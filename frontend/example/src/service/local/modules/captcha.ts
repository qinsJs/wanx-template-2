import { ToastError } from '@wanx/web/error'
import { canvasToDataUrl, renderCaptchaCanvas } from '../../legacy/captcha-canvas'
import { saveCaptchaSession, verifyCaptchaSession } from '../memory'
import { CAPTCHA_TTL_MS, createLocalId, randomCaptchaCode } from './shared'

export function assertCaptcha(params: { captchaKey: string; captchaCode: string }) {
  if (!verifyCaptchaSession(params.captchaKey, params.captchaCode)) {
    throw new ToastError('验证码错误或已过期')
  }
}

export async function getCaptcha() {
  const code = randomCaptchaCode()
  const key = createLocalId()
  saveCaptchaSession(key, code, CAPTCHA_TTL_MS)

  const canvas = renderCaptchaCanvas(code)
  return {
    key,
    image: canvasToDataUrl(canvas),
  }
}
