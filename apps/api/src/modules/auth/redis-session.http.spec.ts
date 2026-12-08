import { randomUUID } from 'node:crypto'

import { Redis } from 'ioredis'
import { afterAll, beforeAll, describe, expect, it } from 'vite-plus/test'

const first = process.env.TEST_API_URL
const second = process.env.TEST_API_SECOND_URL
const redisUrl = process.env.TEST_REDIS_URL

describe.skipIf(!first || !second || !redisUrl)('session HTTP integration', () => {
  let redis: Redis
  const password = 'session-test-password'
  const email = `session-${randomUUID()}@example.test`
  const pendingEmail = `session-${randomUUID()}@example.test`

  const post = (base: string, path: string, body: object) =>
    fetch(`${base}/api/auth/${path}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(10_000),
    })

  const me = (base: string, cookie: string) =>
    fetch(`${base}/api/auth/me`, {
      headers: { cookie },
      signal: AbortSignal.timeout(10_000),
    })

  beforeAll(async () => {
    redis = new Redis(redisUrl!, { enableOfflineQueue: false })
    if (redis.status !== 'ready') await new Promise<void>((resolve) => redis.once('ready', resolve))
  })

  afterAll(() => {
    redis?.disconnect()
  })

  it('shares sessions and distinguishes an outage from a signed-out user', async () => {
    const registration = await post(first!, 'sign-up', {
      email,
      password,
      confirmPassword: password,
    })
    expect(registration.status).toBe(201)
    const cookie = registration.headers.get('set-cookie')?.split(';')[0]
    expect(cookie).toBeTruthy()
    expect((await me(second!, cookie!)).status).toBe(200)

    await redis.call('CLIENT', 'PAUSE', 5000, 'ALL')
    const [profile, login, failedRegistration] = await Promise.all([
      me(first!, cookie!),
      post(first!, 'sign-in', { email, password }),
      post(first!, 'sign-up', {
        email: pendingEmail,
        password,
        confirmPassword: password,
      }),
    ])
    expect(profile.status).toBe(503)
    expect(login.status).toBe(503)
    expect(login.headers.get('set-cookie')).toBeNull()
    expect(failedRegistration.status).toBe(503)
    expect(failedRegistration.headers.get('set-cookie')).toBeNull()

    await redis.ping()
    expect((await me(second!, cookie!)).status).toBe(200)
    expect((await post(first!, 'sign-in', { email: pendingEmail, password })).status).toBe(201)
  }, 20_000)
})
