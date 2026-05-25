import type { RedisClient } from '#/infra/redis/client.js'
import { createRedisJsonStore, type RedisJsonStore } from '#/infra/redis/index.js'

interface CaptchaRecord {
  code: string
}

export class RedisCaptchaStore {
  private readonly json: RedisJsonStore
  private readonly ttlSeconds: number

  constructor(redis: RedisClient, prefix: string, ttlSeconds: number) {
    this.json = createRedisJsonStore(redis, prefix, 'captcha')
    this.ttlSeconds = ttlSeconds
  }

  async save(key: string, code: string): Promise<void> {
    const record: CaptchaRecord = { code: code.toLowerCase() }
    await this.json.set(key, record, this.ttlSeconds)
  }

  async verify(key: string, code: string): Promise<boolean> {
    const record = await this.json.get<CaptchaRecord>(key)
    if (!record) return false

    const valid = record.code === code.toLowerCase()
    if (valid) {
      await this.json.del(key)
    }
    return valid
  }
}
