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

/** 解析请求中的登录态；无效或未登录时返回 null，不抛错。 */
export async function resolveRequestAuth(
  sessionStore: IAuthSessionStore,
  authorization: string | undefined,
): Promise<RequestAuthContext | null> {
  const token = readBearerToken(authorization)
  if (!token) {
    return null
  }

  const session = await sessionStore.get(token)
  if (!session || session.expireAt <= Date.now()) {
    return null
  }

  return {
    userId: session.userId,
    sessionId: session.id,
  }
}

export function createRequireAuth(sessionStore: IAuthSessionStore) {
  return createMiddleware<{ Variables: AuthVariables }>(async (c, next) => {
    const auth = await resolveRequestAuth(sessionStore, c.req.header('Authorization'))
    if (!auth) {
      throw appError.unauthorized()
    }

    c.set('auth', auth)

    await next()
  })
}