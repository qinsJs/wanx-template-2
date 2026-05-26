import type { registerByAccount } from 'contracts'
import type { AuthModuleDeps } from '#/modules/auth/types.js'
import { createAuthSession } from '#/modules/auth/types.js'
import { appError } from '#/error/factory.js'

export function createRegisterByAccount(deps: AuthModuleDeps): registerByAccount {
  return async (params) => {
    await deps.captchaFacade.verifyCaptcha(params)

    const user = await deps.authUserUnitOfWork.transaction(async ({ userRepo, authUserRepo }) => {
      const existing = await authUserRepo.getByAccount(params.account)
      if (existing) {
        throw appError.auth.accountExists()
      }

      const createdUser = await userRepo.create({
        nickname: params.nickname,
        avatarResourceId: params.avatarResourceId ?? null,
      })
      await authUserRepo.create({
        userId: createdUser.id,
        account: params.account,
        password: params.password,
      })

      return createdUser
    })

    const { session, token } = createAuthSession(deps.sessionTtlSeconds, user.id)
    await deps.sessionStore.create(session)

    return { token }
  }
}
