import type {
  IAuthSessionStore,
  IAuthUserRepository,
  IAuthUserUnitOfWork,
} from '@wanx/domain'
import type { CaptchaModuleFacade } from '#/modules/captcha/types.js'

export interface AuthUseCases {
  loginByAccount: import('contracts').loginByAccount
  registerByAccount: import('contracts').registerByAccount
}

export interface AuthModuleDeps {
  authRepo: IAuthUserRepository
  authUserUnitOfWork: IAuthUserUnitOfWork
  sessionStore: IAuthSessionStore
  captchaFacade: CaptchaModuleFacade
  sessionTtlSeconds: number
}

export function createAuthSession(sessionTtlSeconds: number, userId: string) {
  const now = Date.now()
  const expireAt = now + sessionTtlSeconds * 1000
  const sessionId = crypto.randomUUID()

  return {
    session: {
      id: sessionId,
      userId,
      createdAt: now,
      expireAt,
    },
    token: sessionId,
  }
}
