import type { Context, Hono, MiddlewareHandler } from 'hono'
import { USER_HTTP, UpdateUserInfoParamsSchema, okk } from 'contracts'
import { mValidator } from '#/middleware/my-zod-validator.js'
import type { AuthVariables } from '#/middleware/require-auth.js'
import type { UserUseCases } from '#/modules/user/types.js'

type AuthContext = Context<{ Variables: AuthVariables }>

export interface UserRouteHandlers {
  requireAuth: MiddlewareHandler
  useCases: UserUseCases
}

export function registerUserRoutes(api: Hono, handlers: UserRouteHandlers): void {
  api.get(USER_HTTP.getUserInfo.path, handlers.requireAuth, async (c) => {
    const auth = (c as unknown as AuthContext).get('auth')
    return c.json(okk(await handlers.useCases.getUserInfo(auth.userId)))
  })

  api.patch(
    USER_HTTP.updateUserInfo.path,
    handlers.requireAuth,
    mValidator(UpdateUserInfoParamsSchema),
    async (c) => {
      const auth = (c as unknown as AuthContext).get('auth')
      return c.json(okk(await handlers.useCases.updateUserInfo(auth.userId, c.req.valid('json'))))
    },
  )
}
