import { HttpClient } from '@wanx/web/http'
import { unwrapResp, type IResp } from 'contracts'
import type { AxiosError, AxiosResponse } from 'axios'
import { getApiBaseUrl } from '../config'
import type { TokenGetter } from '../types'

export function createAppHttpClient(getToken: TokenGetter) {
  return new HttpClient({
    beforeReq: async (config) => {
      const token = getToken()
      const headers = {
        ...(config.headers as Record<string, string> | undefined),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      }

      return {
        ...config,
        baseURL: getApiBaseUrl(),
        headers,
      }
    },
    onResponse: async (res: AxiosResponse) => {
      return unwrapResp(res.data as IResp<unknown>)
    },
    dontConnect: async (err: AxiosError) => {
      throw err
    },
  })
}
