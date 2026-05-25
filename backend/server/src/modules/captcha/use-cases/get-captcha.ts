import type { getCaptcha } from 'contracts'
import type { CaptchaModuleDeps } from '#/modules/captcha/types.js'

export function createGetCaptcha(deps: CaptchaModuleDeps): getCaptcha {
  return () => deps.captcha.create()
}
