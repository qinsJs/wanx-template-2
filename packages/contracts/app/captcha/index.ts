import type { IHttpRoute } from '../../transport/http/types.js'
import type { getCaptcha } from './getCaptcha.js'
import type { verifyCaptcha } from './verifyCaptcha.js'

export * from './getCaptcha.js'
export * from './verifyCaptcha.js'

/** 对外 HTTP 能力。 */
export interface ICaptchaAction {
  getCaptcha: getCaptcha
}

/** 模块完整行为（含内部 verify）。 */
export interface ICaptchaBehavior {
  getCaptcha: getCaptcha
  verifyCaptcha: verifyCaptcha
}

export const CAPTCHA_HTTP = {
  getCaptcha: { path: '/captcha', method: 'GET' },
} as const satisfies Record<keyof ICaptchaAction, IHttpRoute>
