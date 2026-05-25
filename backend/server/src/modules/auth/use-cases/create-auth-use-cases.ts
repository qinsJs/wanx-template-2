import type { AuthModuleDeps, AuthUseCases } from '#/modules/auth/types.js'
import { createLoginByAccount } from '#/modules/auth/use-cases/login-by-account.js'
import { createRegisterByAccount } from '#/modules/auth/use-cases/register-by-account.js'

export function createAuthUseCases(deps: AuthModuleDeps): AuthUseCases {
  return {
    getCaptcha: () => deps.captcha.create(),
    loginByAccount: createLoginByAccount(deps),
    registerByAccount: createRegisterByAccount(deps),
  }
}
