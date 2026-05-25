import type { Hono } from 'hono'
import { CAPTCHA_HTTP, okk } from 'contracts'
import type { CaptchaUseCases } from '#/modules/captcha/types.js'

export function registerCaptchaRoutes(api: Hono, useCases: CaptchaUseCases): void {
  api.get(CAPTCHA_HTTP.getCaptcha.path, async (c) => {
    return c.json(okk(await useCases.getCaptcha()))
  })
}
