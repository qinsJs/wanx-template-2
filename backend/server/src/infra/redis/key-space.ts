import type { RedisClient } from '#/infra/redis/client.js'
import type { RedisKeySpace } from '#/infra/redis/types.js'

function resolveScannedKey(key: string | string[]): string | null {
  const resolvedKey = Array.isArray(key) ? key[0] : key
  return resolvedKey ?? null
}

export function createRedisKeySpace(prefix: string, ...segments: string[]): RedisKeySpace {
  const base = [prefix, ...segments].join(':')

  return {
    key(id: string) {
      return `${base}:${id}`
    },
    match(pattern = '*') {
      return `${base}:${pattern}`
    },
    async *keysMatching(redis: RedisClient, pattern = '*') {
      for await (const key of redis.scanIterator({ MATCH: this.match(pattern) })) {
        const resolvedKey = resolveScannedKey(key)
        if (resolvedKey) {
          yield resolvedKey
        }
      }
    },
  }
}
