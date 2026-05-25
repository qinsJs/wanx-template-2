import type { RedisClient } from '#/infra/redis/client.js'

export function authRedisKeys(prefix: string) {
  return {
    authSession: (sessionId: string) => `${prefix}:auth:session:${sessionId}`,
  } as const
}

export type AuthRedisKeys = ReturnType<typeof authRedisKeys>

export type AuthInfraRedis = RedisClient
