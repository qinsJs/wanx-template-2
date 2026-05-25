import type { Hono } from 'hono'
import {
  AUTH_HTTP,
  CAPTCHA_HTTP,
  LoginByAccountParamsSchema,
  RegisterByAccountParamsSchema,
  okk,
} from 'contracts'
import { mValidator } from '#/middleware/my-zod-validator.js'
import type { AuthUseCases } from '#/modules/auth/types.js'

export function registerAuthRoutes(api: Hono, useCases: AuthUseCases): void {
  api.get(CAPTCHA_HTTP.getCaptcha.path, async (c) => {
    return c.json(okk(await useCases.getCaptcha()))
  })

  api.post(
    AUTH_HTTP.loginByAccount.path,
    mValidator(LoginByAccountParamsSchema),
    async (c) => {
      return c.json(okk(await useCases.loginByAccount(c.req.valid('json'))))
    },
  )

  api.post(
    AUTH_HTTP.registerByAccount.path,
    mValidator(RegisterByAccountParamsSchema),
    async (c) => {
      return c.json(okk(await useCases.registerByAccount(c.req.valid('json'))))
    },
  )
}
