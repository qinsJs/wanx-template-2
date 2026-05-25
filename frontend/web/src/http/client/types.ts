import type { HttpError } from './http-error.js'

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD' | 'OPTIONS'

export type HttpResponseType = 'json' | 'text' | 'blob' | 'arraybuffer'

export type HttpQueryValue = string | number | boolean | null | undefined

export interface HttpRequestConfig {
  url: string
  method?: HttpMethod
  baseURL?: string
  headers?: Record<string, string>
  params?: Record<string, HttpQueryValue>
  data?: unknown
  timeout?: number
  signal?: AbortSignal
  responseType?: HttpResponseType
}

export interface HttpResponse<T = unknown> {
  data: T
  status: number
  statusText: string
  headers: Record<string, string>
  config: HttpRequestConfig
}

import type { TransportAdapter } from './adapters/types.js'

export type TransportKind = 'axios' | 'fetch'

export interface HttpClientHooks {
  beforeReq?: (
    config: HttpRequestConfig,
  ) => HttpRequestConfig | Promise<HttpRequestConfig>
  onResponse?: <T>(
    response: HttpResponse<T>,
    config: HttpRequestConfig,
  ) => T | Promise<T>
  onError?: (error: HttpError, config: HttpRequestConfig) => never | Promise<never>
}

export interface HttpClientOptions {
  transport?: TransportKind | TransportAdapter
  hooks?: HttpClientHooks
  defaults?: Partial<HttpRequestConfig>
}

export type HttpRequestParams = HttpRequestConfig & {
  beforeReq?: HttpClientHooks['beforeReq']
  onResponse?: HttpClientHooks['onResponse']
  onError?: HttpClientHooks['onError']
}
