import type { IHttpRoute } from '../../transport/http/types.js'
import type { getCaptcha } from './getCaptcha.js'
import type { verifyCaptcha } from './verifyCaptcha.js'

export { CaptchaParamsSchema, type ICaptchaParams } from './captchaParams.js'
export { CaptchaResultSchema, type ICaptchaResult, type getCaptcha } from './getCaptcha.js'
export {
  VerifyCaptchaResultSchema,
  type IVerifyCaptchaResult,
  type verifyCaptcha,
} from './verifyCaptcha.js'

export interface ICaptchaAction {
  getCaptcha: getCaptcha
  verifyCaptcha: verifyCaptcha
}

export const CAPTCHA_HTTP = {
  getCaptcha: { path: '/captcha', method: 'GET' },
  verifyCaptcha: { path: '/captcha/verify', method: 'POST' },
} as const satisfies Record<keyof ICaptchaAction, IHttpRoute>
