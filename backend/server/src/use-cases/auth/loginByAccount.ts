import type { loginByAccount } from 'contracts'
import type { AuthUseCaseDeps } from '#/use-cases/deps.js'

export function createLoginByAccount(deps: AuthUseCaseDeps): loginByAccount {
  return async (params) => {
    await deps.captcha.verify(params.captchaKey, params.captchaCode)

    const auth = await deps.authRepo.validatePassword(params.account, params.password)
    if (!auth) {
      throw new Error('INVALID_CREDENTIALS')
    }

    const now = Date.now()
    const expireAt = now + deps.sessionTtlSeconds * 1000
    const sessionId = crypto.randomUUID()

    await deps.sessionStore.create({
      id: sessionId,
      userId: auth.userId,
      createdAt: now,
      expireAt,
    })

    return {
      token: sessionId,
      expiresAt: new Date(expireAt).toISOString(),
      absoluteExpiresAt: new Date(expireAt).toISOString(),
    }
  }
}
