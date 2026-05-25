import type {
  IAuthSessionStore,
  IAuthUserRepository,
} from '@wanx/domain'
import type { CaptchaModuleFacade } from '#/modules/captcha/types.js'
import type { UserModuleFacade } from '#/modules/user/types.js'

export interface AuthUseCases {
  loginByAccount: import('contracts').loginByAccount
  registerByAccount: import('contracts').registerByAccount
}

export interface AuthModuleDeps {
  authRepo: IAuthUserRepository
  sessionStore: IAuthSessionStore
  captchaFacade: CaptchaModuleFacade
  userFacade: UserModuleFacade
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
