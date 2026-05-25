import svgCaptcha from 'svg-captcha'
import type { ICaptchaParams } from 'contracts'
import type { RedisCaptchaStore } from '#/modules/captcha/infra/redis-captcha-store.js'
import { appError } from '#/error/factory.js'

export interface CaptchaConfig {
  size: number
  noise: number
}

export class CaptchaService {
  constructor(
    private readonly store: RedisCaptchaStore,
    private readonly config: CaptchaConfig,
  ) { }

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
      image: `data:image/svg+xml;base64,${Buffer.from(captcha.data).toString('base64')}`,
    }
  }

  async verify(params: ICaptchaParams): Promise<void> {
    const valid = await this.store.verify(params.captchaKey, params.captchaCode)
    if (!valid) {
      throw appError.captcha.invalid()
    }
  }
}
