import type { RedisClient } from '#/infra/redis/client.js'
import { createRedisKeySpace } from '#/infra/redis/key-space.js'
import type { RedisJsonStore } from '#/infra/redis/types.js'

function normalizeTtl(ttlSeconds: number): number {
  return Math.max(1, ttlSeconds)
}

async function setJson(
  redis: RedisClient,
  key: string,
  value: unknown,
  ttlSeconds: number,
): Promise<void> {
  await redis.set(key, JSON.stringify(value), { EX: normalizeTtl(ttlSeconds) })
}

async function getJson<T>(redis: RedisClient, key: string): Promise<T | null> {
  const raw = await redis.get(key)
  return raw ? JSON.parse(raw) as T : null
}

async function delJson(redis: RedisClient, key: string): Promise<void> {
  await redis.del(key)
}

export function createRedisJsonStore(
  redis: RedisClient,
  prefix: string,
  ...segments: string[]
): RedisJsonStore {
  const keySpace = createRedisKeySpace(prefix, ...segments)

  return {
    key: keySpace.key.bind(keySpace),
    match: keySpace.match.bind(keySpace),
    keysMatching: (pattern) => keySpace.keysMatching(redis, pattern),
    set: (id, value, ttlSeconds) => setJson(redis, keySpace.key(id), value, ttlSeconds),
    get: (id) => getJson(redis, keySpace.key(id)),
    del: (id) => delJson(redis, keySpace.key(id)),
    setByKey: (key, value, ttlSeconds) => setJson(redis, key, value, ttlSeconds),
    getByKey: (key) => getJson(redis, key),
    delByKey: (key) => delJson(redis, key),
  }
}
