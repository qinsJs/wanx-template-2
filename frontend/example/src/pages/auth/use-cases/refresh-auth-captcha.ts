import { getAppService } from '@/service'
import type { AuthPageState } from '../state'

export async function refreshAuthCaptcha(state: AuthPageState): Promise<void> {
  const service = getAppService()
  const captcha = await service.getCaptcha()

  state.form.captchaKey = captcha.key
  state.captchaImage.value = captcha.image
  state.form.captchaCode = ''
}
