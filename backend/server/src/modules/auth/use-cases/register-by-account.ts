import type { registerByAccount } from 'contracts'
import type { AuthModuleDeps } from '#/modules/auth/types.js'
import { createAuthSession } from '#/modules/auth/types.js'
import { appError } from '#/error/factory.js'

export function createRegisterByAccount(deps: AuthModuleDeps): registerByAccount {
  return async (params) => {
    await deps.captcha.verify(params.captchaKey, params.captchaCode)

    const existing = await deps.authRepo.getByAccount(params.account)
    if (existing) {
      throw appError.auth.accountExists()
    }

    const user = await deps.userFacade.createUser({ nickname: params.nickname })
    await deps.authRepo.create({
      userId: user.id,
      account: params.account,
      password: params.password,
    })

    const { session, token } = createAuthSession(deps.sessionTtlSeconds, user.id)
    await deps.sessionStore.create(session)

    return { token }
  }
}
