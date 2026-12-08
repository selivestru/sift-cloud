import { AuthenticationStorage, type SessionRecord } from '@nestjs/authentication'
import { authenticationStoreContract } from '@nestjs/authentication/testing'
import { Redis } from 'ioredis'
import { afterAll, beforeAll, describe, expect, it } from 'vite-plus/test'

import { RedisSessionStore } from './redis-session.store.js'

const url = process.env.TEST_REDIS_URL

describe('RedisSessionStore availability', () => {
  it('reports a storage outage instead of a missing session', async () => {
    const redis = { hmget: () => Promise.reject(new Error('connection refused')) }
    const store = new RedisSessionStore(new AuthenticationStorage(), redis as never)
    await expect(store.getSession('missing')).rejects.toMatchObject({ status: 503 })
  })
})

describe.skipIf(!url)('RedisSessionStore', () => {
  let redis: Redis
  let store: RedisSessionStore
  const userId = `test-${crypto.randomUUID()}`
  const record = (id: string): SessionRecord => ({
    id,
    userId,
    createdAt: new Date(),
    lastActiveAt: new Date(),
    expiresAt: new Date(Date.now() + 60_000),
    metadata: { device: 'test' },
  })

  beforeAll(async () => {
    redis = new Redis(url ?? 'redis://localhost:6379', { enableOfflineQueue: false })
    store = new RedisSessionStore(new AuthenticationStorage(), redis as never)
    if (redis.status !== 'ready') await new Promise<void>((resolve) => redis.once('ready', resolve))
  })

  afterAll(async () => {
    await store.deleteUserSessions(userId)
    redis.disconnect()
  })

  it('shares records, moves activity forward and removes sessions once', async () => {
    const session = record(crypto.randomUUID())
    await store.createSession(session)
    expect(await store.getSession(session.id)).toEqual(session)
    expect(await store.listUserSessions(userId)).toEqual([session])

    const later = new Date(Date.now() + 1000)
    await store.touchSession(session.id, later)
    await store.touchSession(session.id, session.lastActiveAt)
    expect((await store.getSession(session.id))?.lastActiveAt).toEqual(later)
    const results = await Promise.all([
      store.deleteSession(session.id),
      store.deleteSession(session.id),
    ])
    expect(results.filter(Boolean)).toHaveLength(1)
    await store.touchSession(session.id, new Date(Date.now() + 2000))
    expect(await store.getSession(session.id)).toBeUndefined()
    expect(await store.listUserSessions(userId)).toEqual([])
  })

  it('removes only the selected user sessions', async () => {
    const first = record(crypto.randomUUID())
    const second = record(crypto.randomUUID())
    await Promise.all([store.createSession(first), store.createSession(second)])
    await store.deleteUserSessions(userId)
    expect(await store.listUserSessions(userId)).toEqual([])
    expect(await store.getSession(first.id)).toBeUndefined()
    expect(await store.getSession(second.id)).toBeUndefined()
  })

  it('preserves metadata and expiration while recording activity', async () => {
    const session = {
      ...record(crypto.randomUUID()),
      metadata: { empty: [], nested: { tags: ['one', 2] } },
    }
    await store.createSession(session)
    const later = new Date(Date.now() + 1000)
    await store.touchSession(session.id, later)
    expect(await store.getSession(session.id)).toEqual({ ...session, lastActiveAt: later })
    expect(await redis.pexpiretime(`sift-cloud:auth:session:${session.id}`)).toBe(
      session.expiresAt.getTime(),
    )
    await store.deleteSession(session.id)
  })

  it('expires the session and index together', async () => {
    const session = { ...record(crypto.randomUUID()), expiresAt: new Date(Date.now() + 100) }
    await store.createSession(session)
    await new Promise((resolve) => setTimeout(resolve, 150))
    expect(await store.getSession(session.id)).toBeUndefined()
    expect(await store.listUserSessions(userId)).toEqual([])
  })

  const offset = Date.now() - 1_700_000_000_000 + 86_400_000
  const shifted = (date: Date, direction: number) => new Date(date.getTime() + direction * offset)
  const shiftRecord = (session: SessionRecord, direction: number): SessionRecord => ({
    ...session,
    createdAt: shifted(session.createdAt, direction),
    lastActiveAt: shifted(session.lastActiveAt, direction),
    expiresAt: shifted(session.expiresAt, direction),
  })
  const created = new Set<string>()
  const cases = authenticationStoreContract(
    () => ({
      sessions: {
        createSession: async (session) => {
          created.add(session.id)
          await store.createSession(shiftRecord(session, 1))
        },
        getSession: async (id) => {
          const session = await store.getSession(id)
          return session && shiftRecord(session, -1)
        },
        touchSession: (id, date) => store.touchSession(id, shifted(date, 1)),
        deleteSession: (id) => store.deleteSession(id),
        listUserSessions: async (id) =>
          (await store.listUserSessions(id)).map((session) => shiftRecord(session, -1)),
        deleteUserSessions: (id) => store.deleteUserSessions(id),
      },
    }),
    { contracts: ['sessions'], concurrent: true },
  )
  it.each(cases)('$name', async (contract) => {
    await expect(contract.run()).resolves.toBeUndefined()
  })
  afterAll(async () => {
    await Promise.all([...created].map((id) => store.deleteSession(id)))
  })
})
