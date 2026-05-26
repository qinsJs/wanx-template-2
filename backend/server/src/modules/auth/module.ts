import type { Hono } from 'hono'
import type { ServerModule } from '#/core/types.js'
import type { IAuthUserRepository, IAuthUserUnitOfWork, IAuthSessionStore } from '@wanx/domain'
import type { RedisClient } from '#/infra/redis/client.js'
import type { CaptchaModule } from '#/modules/captcha/module.js'
import { RedisAuthSessionStore } from '#/modules/auth/infra/redis-auth-session-store.js'
import { registerAuthRoutes } from '#/modules/auth/routes.js'
import type { AuthModuleDeps, AuthUseCases } from '#/modules/auth/types.js'
import { createAuthUseCases } from '#/modules/auth/use-cases/create-use-cases.js'

export interface AuthModuleOptions {
  redis: RedisClient
  authRepo: IAuthUserRepository
  authUserUnitOfWork: IAuthUserUnitOfWork
  captchaModule: CaptchaModule
  redisKeyPrefix: string
  sessionTtlSeconds: number
  sessionStore?: IAuthSessionStore
}

export class AuthModule implements ServerModule {
  readonly name = 'auth'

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
    this.moduleDeps = {
      authRepo: this.options.authRepo,
      authUserUnitOfWork: this.options.authUserUnitOfWork,
      sessionStore: this.options.sessionStore
        ?? new RedisAuthSessionStore(this.options.redis, this.options.redisKeyPrefix),
      captchaFacade: this.options.captchaModule.captchaFacade,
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
    this.moduleDeps = null
    this.useCases = null
  }
}

export function createAuthModule(options: AuthModuleOptions): AuthModule {
  return new AuthModule(options)
}
