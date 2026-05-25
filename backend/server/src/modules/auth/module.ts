import type { Hono } from 'hono'
import type { ServerModule } from '#/core/types.js'
import type { AppRepositories } from '#/infra/repository/types.js'
import { connectRedis, type RedisClient } from '#/infra/redis/client.js'
import { CaptchaService } from '#/modules/auth/infra/captcha-service.js'
import { authRedisKeys } from '#/modules/auth/infra/keys.js'
import { RedisAuthSessionStore } from '#/modules/auth/infra/redis-auth-session-store.js'
import { RedisCaptchaStore } from '#/modules/auth/infra/redis-captcha-store.js'
import { registerAuthRoutes } from '#/modules/auth/routes.js'
import type { AuthModuleDeps, AuthUseCases } from '#/modules/auth/types.js'
import { createAuthUseCases } from '#/modules/auth/use-cases/create-auth-use-cases.js'
import type { UserModule } from '#/modules/user/module.js'

export interface AuthModuleOptions {
  repos: AppRepositories
  userModule: UserModule
  redisKeyPrefix: string
  sessionTtlSeconds: number
  captcha: {
    ttlSeconds: number
    size: number
    noise: number
  }
}

export class AuthModule implements ServerModule {
  readonly name = 'auth'

  private redis: RedisClient | null = null
  private moduleDeps: AuthModuleDeps | null = null
  private useCases: AuthUseCases | null = null

  constructor(private readonly options: AuthModuleOptions) { }

  /** 供 user 模块鉴权等场景复用。 */
  get deps(): AuthModuleDeps {
    if (!this.moduleDeps) {
      throw new Error('AuthModule deps unavailable before setup()')
    }
    return this.moduleDeps
  }

  async setup(): Promise<void> {
    this.redis = await connectRedis()

    const keys = authRedisKeys(this.options.redisKeyPrefix)
    const captchaStore = new RedisCaptchaStore(
      this.redis,
      keys,
      this.options.captcha.ttlSeconds,
    )

    this.moduleDeps = {
      authRepo: this.options.repos.authUserRepo,
      sessionStore: new RedisAuthSessionStore(this.redis, keys),
      captcha: new CaptchaService(captchaStore, {
        size: this.options.captcha.size,
        noise: this.options.captcha.noise,
      }),
      userFacade: this.options.userModule.userFacade,
      sessionTtlSeconds: this.options.sessionTtlSeconds,
    }

    this.useCases = createAuthUseCases(this.moduleDeps)
  }

  mount(api: Hono): void {
    if (!this.useCases) {
      throw new Error('AuthModule must call setup() before mount()')
    }

    registerAuthRoutes(api, this.useCases)
  }

  async dispose(): Promise<void> {
    if (this.redis?.isOpen) {
      await this.redis.quit()
    }
    this.redis = null
    this.moduleDeps = null
    this.useCases = null
  }
}

export function createAuthModule(options: AuthModuleOptions): AuthModule {
  return new AuthModule(options)
}
