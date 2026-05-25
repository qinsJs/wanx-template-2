import type { getCaptcha, verifyCaptcha } from 'contracts'
import type { CaptchaService } from '#/modules/captcha/infra/captcha-service.js'

/** 供 auth 等模块校验验证码。 */
export type CaptchaVerifier = verifyCaptcha

export interface CaptchaUseCases {
  getCaptcha: getCaptcha
}

export interface CaptchaModuleDeps {
  captcha: CaptchaService
}
