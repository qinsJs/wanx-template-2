import type { CaptchaModuleDeps, CaptchaModuleFacade } from '#/modules/captcha/types.js'
import { createVerifyCaptcha } from '#/modules/captcha/use-cases/verify-captcha.js'

export function createCaptchaFacade(deps: CaptchaModuleDeps): CaptchaModuleFacade {
  return {
    verifyCaptcha: createVerifyCaptcha(deps),
  }
}
