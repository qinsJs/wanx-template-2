import type { Hono } from 'hono'
import type { ServerModule } from '#/core/types.js'
import type { RedisClient } from '#/infra/redis/client.js'
import { CaptchaService } from '#/modules/captcha/infra/captcha-service.js'
import { RedisCaptchaStore } from '#/modules/captcha/infra/redis-captcha-store.js'
import { registerCaptchaRoutes } from '#/modules/captcha/routes.js'
import type { CaptchaModuleDeps, CaptchaModuleFacade, CaptchaUseCases } from '#/modules/captcha/types.js'
import { createCaptchaFacade } from '#/modules/captcha/use-cases/facade.js'
import { createGetCaptcha } from '#/modules/captcha/use-cases/get-captcha.js'

export interface CaptchaModuleOptions {
  redis: RedisClient
  redisKeyPrefix: string
  ttlSeconds: number
  size: number
  noise: number
}

export class CaptchaModule implements ServerModule {
  readonly name = 'captcha'

  private deps: CaptchaModuleDeps | null = null
  private facade: CaptchaModuleFacade | null = null
  private useCases: CaptchaUseCases | null = null

  constructor(private readonly options: CaptchaModuleOptions) { }

  /** 供 auth 等模块校验验证码。 */
  get captchaFacade(): CaptchaModuleFacade {
    if (!this.facade) {
      throw new Error('CaptchaModule facade unavailable before setup()')
    }
    return this.facade
  }

  async setup(): Promise<void> {
    const store = new RedisCaptchaStore(
      this.options.redis,
      this.options.redisKeyPrefix,
      this.options.ttlSeconds,
    )

    this.deps = {
      captcha: new CaptchaService(store, {
        size: this.options.size,
        noise: this.options.noise,
      }),
    }

    this.facade = createCaptchaFacade(this.deps)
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
    this.deps = null
    this.facade = null
    this.useCases = null
  }
}

export function createCaptchaModule(options: CaptchaModuleOptions): CaptchaModule {
  return new CaptchaModule(options)
}
