import { HttpClient, type IParam_HttpClientRequest } from '@wanx/web/http'
import { ToastError } from '@wanx/web/error'
import { showError } from '@wanx/web/util'
import { RespError, unwrapResp, type IResp } from 'contracts'
import axios, { type AxiosError, type AxiosResponse } from 'axios'
import { getApiBaseUrl } from '../config'
import type { TokenGetter } from '../types'

export interface CreateAppHttpClientOptions {
  /** 请求失败且错误可解析时自动 toast，默认开启 */
  showErrorOnFailure?: boolean
}

export type AppHttpRequestConfig = IParam_HttpClientRequest & {
  /** 为 true 时跳过本次请求的自动 showError */
  silent?: boolean
}

export function resolveHttpErrorMessage(error: unknown): string | null {
  if (error instanceof RespError || error instanceof ToastError) {
    return error.message
  }

  if (axios.isAxiosError(error)) {
    const data = error.response?.data
    if (data && typeof data === 'object' && 'message' in data) {
      const message = (data as IResp).message
      if (typeof message === 'string' && message.trim()) {
        return message
      }
    }
  }

  return null
}

export function createAppHttpClient(
  getToken: TokenGetter,
  options: CreateAppHttpClientOptions = {},
) {
  const showErrorOnFailure = options.showErrorOnFailure ?? true

  const inner = new HttpClient({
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

  async function request<T>(conf: AppHttpRequestConfig = {}): Promise<T> {
    const { silent = false, ...requestConfig } = conf

    try {
      return await inner.request<T>(requestConfig)
    } catch (error) {
      if (showErrorOnFailure && !silent) {
        const message = resolveHttpErrorMessage(error)
        if (message) {
          showError(message)
        }
      }
      throw error
    }
  }

  return {
    request,
    setHooks: inner.setHooks.bind(inner),
  }
}

export type AppHttpClient = ReturnType<typeof createAppHttpClient>
