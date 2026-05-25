import type { Hono } from 'hono'
import type { ServerModule } from '#/core/types.js'
import type { AuthModule } from '#/modules/auth/module.js'
import { createRequireAuth } from '#/middleware/require-auth.js'
import { registerUserRoutes } from '#/modules/user/routes.js'
import type { UserModuleDeps } from '#/modules/user/types.js'
import { createUserUseCases } from '#/modules/user/use-cases/create-use-cases.js'

export interface UserModuleOptions extends UserModuleDeps {}

export class UserModule implements ServerModule {
  readonly name = 'user'

  private deps: UserModuleDeps | null = null
  private authModule: AuthModule | null = null

  constructor(private readonly options: UserModuleOptions) { }

  /** 绑定 auth 模块，mount 前调用。 */
  bindAuth(authModule: AuthModule): void {
    this.authModule = authModule
  }

  async setup(): Promise<void> {
    this.deps = {
      userRepo: this.options.userRepo,
      authUserRepo: this.options.authUserRepo,
    }
  }

  mount(api: Hono): void {
    if (!this.deps || !this.authModule) {
      throw new Error('UserModule requires setup() and bindAuth() before mount()')
    }

    registerUserRoutes(api, {
      requireAuth: createRequireAuth(this.authModule.deps.sessionStore),
      useCases: createUserUseCases(this.deps),
    })
  }
}

export function createUserModule(options: UserModuleOptions): UserModule {
  return new UserModule(options)
}
