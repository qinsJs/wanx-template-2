import type { Hono } from 'hono'
import type { ServerModule } from '#/core/types.js'
import type { AppRepositories } from '#/infra/repository/types.js'
import type { AuthModule } from '#/modules/auth/module.js'
import { createRequireAuth } from '#/middleware/require-auth.js'
import { registerUserRoutes } from '#/modules/user/routes.js'
import type { UserModuleDeps, UserModuleFacade } from '#/modules/user/types.js'
import { createGetUserInfo } from '#/modules/user/use-cases/get-user-info.js'
import { createUpdateUserInfo } from '#/modules/user/use-cases/update-user-info.js'
import { createUserFacade } from '#/modules/user/use-cases/facade.js'

export interface UserModuleOptions {
  repos: AppRepositories
}

export class UserModule implements ServerModule {
  readonly name = 'user'

  private deps: UserModuleDeps | null = null
  private facade: UserModuleFacade | null = null
  private authModule: AuthModule | null = null

  constructor(private readonly options: UserModuleOptions) { }

  /** 绑定 auth 模块，mount 前调用。 */
  bindAuth(authModule: AuthModule): void {
    this.authModule = authModule
  }

  /** 供 auth 模块注册时创建用户。 */
  get userFacade(): UserModuleFacade {
    if (!this.facade) {
      throw new Error('UserModule facade unavailable before setup()')
    }
    return this.facade
  }

  async setup(): Promise<void> {
    this.deps = {
      userRepo: this.options.repos.userRepo,
      authUserRepo: this.options.repos.authUserRepo,
    }
    this.facade = createUserFacade(this.deps)
  }

  mount(api: Hono): void {
    if (!this.deps || !this.authModule) {
      throw new Error('UserModule requires setup() and bindAuth() before mount()')
    }

    registerUserRoutes(api, {
      requireAuth: createRequireAuth(this.authModule.deps.sessionStore),
      getUserInfo: createGetUserInfo(this.deps),
      updateUserInfo: createUpdateUserInfo(this.deps),
    })
  }
}

export function createUserModule(options: UserModuleOptions): UserModule {
  return new UserModule(options)
}
