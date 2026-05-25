import type { Hono } from 'hono'
import type { ServerModule } from '#/core/types.js'
import { connectRedis, type RedisClient } from '#/infra/redis/client.js'
import { CaptchaService } from '#/modules/captcha/infra/captcha-service.js'
import { captchaRedisKeys } from '#/modules/captcha/infra/keys.js'
import { RedisCaptchaStore } from '#/modules/captcha/infra/redis-captcha-store.js'
import { registerCaptchaRoutes } from '#/modules/captcha/routes.js'
import type { CaptchaModuleDeps, CaptchaUseCases, CaptchaVerifier } from '#/modules/captcha/types.js'
import { createGetCaptcha } from '#/modules/captcha/use-cases/get-captcha.js'

export interface CaptchaModuleOptions {
  redisKeyPrefix: string
  ttlSeconds: number
  size: number
  noise: number
}

export class CaptchaModule implements ServerModule {
  readonly name = 'captcha'

  private redis: RedisClient | null = null
  private deps: CaptchaModuleDeps | null = null
  private useCases: CaptchaUseCases | null = null

  constructor(private readonly options: CaptchaModuleOptions) { }

  /** 供 auth 等模块校验验证码。 */
  get verifier(): CaptchaVerifier {
    if (!this.deps) {
      throw new Error('CaptchaModule verifier unavailable before setup()')
    }
    return (params) => this.deps!.captcha.verify(params)
  }

  async setup(): Promise<void> {
    this.redis = await connectRedis()

    const keys = captchaRedisKeys(this.options.redisKeyPrefix)
    const store = new RedisCaptchaStore(this.redis, keys, this.options.ttlSeconds)

    this.deps = {
      captcha: new CaptchaService(store, {
        size: this.options.size,
        noise: this.options.noise,
      }),
    }

    this.useCases = {
      getCaptcha: createGetCaptcha(this.deps),
    }
  }

  mount(api: Hono): void {
    if (!this.useCases) {
      throw new Error('CaptchaModule must call setup() before mount()')
    }

    registerCaptchaRoutes(api, this.useCases)
  }

  async dispose(): Promise<void> {
    if (this.redis?.isOpen) {
      await this.redis.quit()
    }
    this.redis = null
    this.deps = null
    this.useCases = null
  }
}

export function createCaptchaModule(options: CaptchaModuleOptions): CaptchaModule {
  return new CaptchaModule(options)
}
