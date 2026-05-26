import { CAPTCHA_HTTP } from 'contracts'
import type { AppService } from '../../types'
import type { AppHttpClient } from '../create-http-client'

export function getCaptcha(client: AppHttpClient) {
  return client.request<Awaited<ReturnType<AppService['getCaptcha']>>>({
    url: CAPTCHA_HTTP.getCaptcha.path,
    method: CAPTCHA_HTTP.getCaptcha.method,
  })
}
