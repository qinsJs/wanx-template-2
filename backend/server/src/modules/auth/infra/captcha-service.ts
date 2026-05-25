import svgCaptcha from 'svg-captcha'
import type { RedisCaptchaStore } from '#/modules/auth/infra/redis-captcha-store.js'
import { appError } from '#/error/factory.js'

export interface CaptchaConfig {
  size: number
  noise: number
}

export class CaptchaService {
  constructor(
    private readonly store: RedisCaptchaStore,
    private readonly config: CaptchaConfig,
  ) {}

  async create(): Promise<{ key: string; image: string }> {
    const captcha = svgCaptcha.create({
      size: this.config.size,
      noise: this.config.noise,
      ignoreChars: '0oO1ilI',
    })

    const key = crypto.randomUUID()
    await this.store.save(key, captcha.text)

    return {
      key,
      image: captcha.data,
    }
  }

  async verify(key: string, code: string): Promise<void> {
    const valid = await this.store.verify(key, code)
    if (!valid) {
      throw appError.auth.invalidCaptcha()
    }
  }
}
