import type { getCaptcha, verifyCaptcha } from 'contracts'
import type { CaptchaService } from '#/modules/captcha/infra/captcha-service.js'

/** 供 auth 等模块跨模块调用的能力。 */
export interface CaptchaModuleFacade {
  verifyCaptcha: verifyCaptcha
}

export interface CaptchaUseCases {
  getCaptcha: getCaptcha
}

export interface CaptchaModuleDeps {
  captcha: CaptchaService
}
