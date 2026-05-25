import type { RedisClient } from '#/infra/redis/client.js'
import { createRedisKeySpace } from '#/infra/redis/key-space.js'
import type { RedisStringStore } from '#/infra/redis/types.js'

function normalizeTtl(ttlSeconds: number): number {
  return Math.max(1, ttlSeconds)
}

async function setString(
  redis: RedisClient,
  key: string,
  value: string,
  ttlSeconds: number,
): Promise<void> {
  await redis.set(key, value, { EX: normalizeTtl(ttlSeconds) })
}

async function getString(redis: RedisClient, key: string): Promise<string | null> {
  return redis.get(key)
}

async function delString(redis: RedisClient, key: string): Promise<void> {
  await redis.del(key)
}

export function createRedisStringStore(
  redis: RedisClient,
  prefix: string,
  ...segments: string[]
): RedisStringStore {
  const keySpace = createRedisKeySpace(prefix, ...segments)

  return {
    key: keySpace.key.bind(keySpace),
    match: keySpace.match.bind(keySpace),
    keysMatching: (pattern) => keySpace.keysMatching(redis, pattern),
    set: (id, value, ttlSeconds) => setString(redis, keySpace.key(id), value, ttlSeconds),
    get: (id) => getString(redis, keySpace.key(id)),
    del: (id) => delString(redis, keySpace.key(id)),
    setByKey: (key, value, ttlSeconds) => setString(redis, key, value, ttlSeconds),
    getByKey: (key) => getString(redis, key),
    delByKey: (key) => delString(redis, key),
  }
}
