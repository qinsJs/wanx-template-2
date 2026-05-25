import type { verifyCaptcha } from 'contracts'
import type { CaptchaModuleDeps } from '#/modules/captcha/types.js'

export function createVerifyCaptcha(deps: CaptchaModuleDeps): verifyCaptcha {
  return (params) => deps.captcha.verify(params)
}
