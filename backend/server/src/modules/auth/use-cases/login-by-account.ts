import type { loginByAccount } from 'contracts'
import type { AuthModuleDeps } from '#/modules/auth/types.js'
import { createAuthSession } from '#/modules/auth/types.js'
import { appError } from '#/error/factory.js'

export function createLoginByAccount(deps: AuthModuleDeps): loginByAccount {
  return async (params) => {
    await deps.captcha.verify(params.captchaKey, params.captchaCode)

    const auth = await deps.authRepo.validatePassword(params.account, params.password)
    if (!auth) {
      throw appError.auth.loginFailed()
    }

    const { session, token } = createAuthSession(deps.sessionTtlSeconds, auth.userId)
    await deps.sessionStore.create(session)

    return { token }
  }
}
