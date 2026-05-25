import type { Context, Hono } from 'hono'
import { USER_HTTP, UpdateUserInfoParamsSchema, okk } from 'contracts'
import { mValidator } from '#/middleware/my-zod-validator.js'
import type { AuthVariables } from '#/middleware/require-auth.js'
import type { GetUserInfoHandler, UpdateUserInfoHandler } from '#/modules/user/types.js'
import type { MiddlewareHandler } from 'hono'

type AuthContext = Context<{ Variables: AuthVariables }>

export interface UserRouteHandlers {
  requireAuth: MiddlewareHandler
  getUserInfo: GetUserInfoHandler
  updateUserInfo: UpdateUserInfoHandler
}

export function registerUserRoutes(api: Hono, handlers: UserRouteHandlers): void {
  api.get(USER_HTTP.getUserInfo.path, handlers.requireAuth, async (c) => {
    const auth = (c as unknown as AuthContext).get('auth')
    return c.json(okk(await handlers.getUserInfo(auth)()))
  })

  api.patch(
    USER_HTTP.updateUserInfo.path,
    handlers.requireAuth,
    mValidator(UpdateUserInfoParamsSchema),
    async (c) => {
      const auth = (c as unknown as AuthContext).get('auth')
      return c.json(okk(await handlers.updateUserInfo(auth)(c.req.valid('json'))))
    },
  )
}
