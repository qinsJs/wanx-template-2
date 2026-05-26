import { getAppService } from '@/service'
import type { AuthPageState } from '../state'
import { refreshAuthCaptcha } from './refresh-auth-captcha'

export async function initAuthPage(state: AuthPageState): Promise<void> {
  const service = getAppService()
  await service.init()
  await refreshAuthCaptcha(state)
}
