import {
  AuthenticationStorage,
  type SessionRecord,
  type SessionStore,
} from '@nestjs/authentication'
import { Injectable, ServiceUnavailableException } from '@nestjs/common'

import { RedisService } from '~/infrastructure/redis/redis.service.js'

const prefix = 'auth:'
const sessionKey = (id: string) => `${prefix}session:${id}`
const userKey = (id: string) => `${prefix}user-sessions:${id}`

const createScript = `
  local kind = redis.call('TYPE', KEYS[2]).ok
  if kind ~= 'none' and kind ~= 'set' then return redis.error_reply('Invalid session index') end
  if redis.call('EXISTS', KEYS[1]) ~= 0 then return redis.error_reply('Duplicate session') end
  local added = redis.pcall('SADDEX', KEYS[2], 'MNX', 'PXAT', ARGV[2], 'MEMBERS', 1, ARGV[1])
  if type(added) == 'table' and added.err then return added end
  if added ~= 1 then return redis.error_reply('Duplicate session index') end
  local saved = redis.pcall('HSET', KEYS[1], 'record', ARGV[3], 'activity', ARGV[4])
  if type(saved) == 'table' and saved.err then
    redis.call('SREM', KEYS[2], ARGV[1])
    return saved
  end
  local expiry = redis.pcall('PEXPIREAT', KEYS[1], ARGV[2])
  if type(expiry) == 'table' and expiry.err then
    redis.call('DEL', KEYS[1])
    redis.call('SREM', KEYS[2], ARGV[1])
    return expiry
  end
  return 1
`

const touchScript = `
  local value = redis.call('HGET', KEYS[1], 'activity')
  if not value then return 0 end
  if tonumber(ARGV[1]) > tonumber(value) then
    redis.call('HSET', KEYS[1], 'activity', ARGV[1])
  end
  return 1
`

const deleteScript = `
  local value = redis.call('HGET', KEYS[1], 'record')
  if not value then return 0 end
  local record = cjson.decode(value)
  if record.userId ~= ARGV[2] then return redis.error_reply('Session owner changed') end
  local kind = redis.call('TYPE', KEYS[2]).ok
  if kind ~= 'none' and kind ~= 'set' then return redis.error_reply('Invalid session index') end
  redis.call('DEL', KEYS[1])
  redis.call('SREM', KEYS[2], ARGV[1])
  return 1
`

const snapshotScript = `
  if #redis.call('SMEMBERS', KEYS[1]) ~= #ARGV then return false end
  for _, id in ipairs(ARGV) do
    if redis.call('SISMEMBER', KEYS[1], id) == 0 then return false end
  end
  local result = {}
  for i = 2, #KEYS do
    local value = redis.call('HMGET', KEYS[i], 'record', 'activity')
    if value[1] and value[2] then table.insert(result, value) end
  end
  return result
`

const deleteUserScript = `
  if #redis.call('SMEMBERS', KEYS[1]) ~= #ARGV then return 0 end
  for _, id in ipairs(ARGV) do
    if redis.call('SISMEMBER', KEYS[1], id) == 0 then return 0 end
  end
  for i = 2, #KEYS do redis.call('DEL', KEYS[i]) end
  redis.call('DEL', KEYS[1])
  return 1
`

type StoredSession = Omit<SessionRecord, 'createdAt' | 'expiresAt' | 'lastActiveAt' | 'extra'> & {
  createdAt: number
  expiresAt: number
  lastActiveAt: number
}

const serialize = ({ extra: _extra, ...record }: SessionRecord): string =>
  JSON.stringify({
    ...record,
    createdAt: record.createdAt.getTime(),
    expiresAt: record.expiresAt.getTime(),
    lastActiveAt: record.lastActiveAt.getTime(),
  })

const deserialize = (value: string, activity: string): SessionRecord => {
  const record = JSON.parse(value) as StoredSession
  return {
    ...record,
    createdAt: new Date(record.createdAt),
    expiresAt: new Date(record.expiresAt),
    lastActiveAt: new Date(Number(activity)),
  }
}

@Injectable()
export class RedisSessionStore implements SessionStore {
  constructor(
    storage: AuthenticationStorage,
    private readonly redisService: RedisService,
  ) {
    storage.registerSource({ sessions: this })
  }

  async getSession(id: string): Promise<SessionRecord | undefined> {
    return this.run(async () => {
      const [value, activity] = await this.redisService.hmget(sessionKey(id), 'record', 'activity')
      return value === null || activity === null ? undefined : deserialize(value, activity)
    })
  }

  async createSession(record: SessionRecord): Promise<void> {
    await this.run(async () => {
      await this.redisService.eval(
        createScript,
        2,
        sessionKey(record.id),
        userKey(record.userId),
        record.id,
        record.expiresAt.getTime(),
        serialize(record),
        record.lastActiveAt.getTime(),
      )
    })
  }

  async touchSession(id: string, lastActiveAt: Date): Promise<void> {
    await this.run(async () => {
      await this.redisService.eval(touchScript, 1, sessionKey(id), lastActiveAt.getTime())
    })
  }

  async deleteSession(id: string): Promise<boolean> {
    return this.run(async () => {
      const [value, activity] = await this.redisService.hmget(sessionKey(id), 'record', 'activity')
      if (value === null || activity === null) return false
      const record = deserialize(value, activity)
      return (
        (await this.redisService.eval(
          deleteScript,
          2,
          sessionKey(id),
          userKey(record.userId),
          id,
          record.userId,
        )) === 1
      )
    })
  }

  async listUserSessions(userId: string): Promise<SessionRecord[]> {
    return this.run(async () => {
      for (let attempt = 0; attempt < 5; attempt++) {
        const ids = await this.redisService.smembers(userKey(userId))
        const values = await this.redisService.eval(
          snapshotScript,
          ids.length + 1,
          userKey(userId),
          ...ids.map(sessionKey),
          ...ids,
        )
        if (Array.isArray(values)) {
          return values.map(([value, activity]: [string, string]) => deserialize(value, activity))
        }
      }
      throw new Error('Session index changed repeatedly')
    })
  }

  async deleteUserSessions(userId: string): Promise<void> {
    await this.run(async () => {
      for (let attempt = 0; attempt < 5; attempt++) {
        const ids = await this.redisService.smembers(userKey(userId))
        const deleted = await this.redisService.eval(
          deleteUserScript,
          ids.length + 1,
          userKey(userId),
          ...ids.map(sessionKey),
          ...ids,
        )
        if (deleted === 1) return
      }
      throw new Error('Session index changed repeatedly')
    })
  }

  private async run<T>(operation: () => Promise<T>): Promise<T> {
    try {
      return await operation()
    } catch (cause) {
      throw new ServiceUnavailableException('Session storage unavailable', { cause })
    }
  }
}
