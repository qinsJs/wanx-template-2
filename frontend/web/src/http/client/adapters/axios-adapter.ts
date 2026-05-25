import axios, { type AxiosError, type AxiosInstance, type AxiosResponse } from 'axios'
import { HttpError } from '../http-error.js'
import type { HttpRequestConfig, HttpResponse } from '../types.js'
import type { TransportAdapter } from './types.js'

function toAxiosResponse<T>(response: AxiosResponse<T>, config: HttpRequestConfig): HttpResponse<T> {
  const headers = Object.fromEntries(
    Object.entries(response.headers).map(([key, value]) => [key, String(value)]),
  )

  return {
    data: response.data,
    status: response.status,
    statusText: response.statusText,
    headers,
    config,
  }
}

function toHttpError(error: AxiosError, config: HttpRequestConfig): HttpError {
  if (error.response) {
    return new HttpError(
      error.message || 'Request failed',
      config,
      toAxiosResponse(error.response, config),
      error,
    )
  }

  return new HttpError(error.message || 'Network error', config, undefined, error)
}

export class AxiosAdapter implements TransportAdapter {
  readonly kind = 'axios' as const

  private readonly client: AxiosInstance

  constructor(client: AxiosInstance = axios.create()) {
    this.client = client
  }

  async send<T>(config: HttpRequestConfig): Promise<HttpResponse<T>> {
    try {
      const response = await this.client.request<T>({
        url: config.url,
        method: config.method,
        baseURL: config.baseURL,
        headers: config.headers,
        params: config.params,
        data: config.data,
        timeout: config.timeout,
        signal: config.signal,
        responseType: config.responseType,
      })

      return toAxiosResponse(response, config)
    } catch (error) {
      throw toHttpError(error as AxiosError, config)
    }
  }
}
