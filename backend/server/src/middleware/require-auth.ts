import { createMiddleware } from 'hono/factory'
import type { IAuthSessionStore } from '@wanx/domain'
import { appError } from '#/error/factory.js'

export interface RequestAuthContext {
  userId: string
  sessionId: string
}

export type AuthVariables = {
  auth: RequestAuthContext
}

function readBearerToken(authorization: string | undefined): string | null {
  if (!authorization) return null
  const [scheme, token] = authorization.split(' ')
  if (scheme?.toLowerCase() !== 'bearer' || !token) return null
  return token
}

export function createRequireAuth(sessionStore: IAuthSessionStore) {
  return createMiddleware<{ Variables: AuthVariables }>(async (c, next) => {
    const token = readBearerToken(c.req.header('Authorization'))
    if (!token) {
      throw appError.unauthorized()
    }

    const session = await sessionStore.get(token)
    if (!session || session.expireAt <= Date.now()) {
      throw appError.unauthorized()
    }

    c.set('auth', {
      userId: session.userId,
      sessionId: session.id,
    })

    await next()
  })
}
