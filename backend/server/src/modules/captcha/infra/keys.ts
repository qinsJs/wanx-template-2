import type { RedisClient } from '#/infra/redis/client.js'

export function captchaRedisKeys(prefix: string) {
  return {
    captcha: (key: string) => `${prefix}:captcha:${key}`,
  } as const
}

export type CaptchaRedisKeys = ReturnType<typeof captchaRedisKeys>

export type CaptchaInfraRedis = RedisClient
