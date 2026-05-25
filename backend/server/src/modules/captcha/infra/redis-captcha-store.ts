import type { CaptchaInfraRedis, CaptchaRedisKeys } from '#/modules/captcha/infra/keys.js'

interface CaptchaRecord {
  code: string
}

export class RedisCaptchaStore {
  constructor(
    private readonly redis: CaptchaInfraRedis,
    private readonly keys: CaptchaRedisKeys,
    private readonly ttlSeconds: number,
  ) {}

  async save(key: string, code: string): Promise<void> {
    const record: CaptchaRecord = { code: code.toLowerCase() }
    await this.redis.set(this.keys.captcha(key), JSON.stringify(record), { EX: this.ttlSeconds })
  }

  async verify(key: string, code: string): Promise<boolean> {
    const raw = await this.redis.get(this.keys.captcha(key))
    if (!raw) return false

    const record = JSON.parse(raw) as CaptchaRecord
    const valid = record.code === code.toLowerCase()
    if (valid) {
      await this.redis.del(this.keys.captcha(key))
    }
    return valid
  }
}
