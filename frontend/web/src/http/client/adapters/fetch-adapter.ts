import { HttpError } from '../http-error.js'
import type { HttpRequestConfig, HttpResponse } from '../types.js'
import {
  buildRequestUrl,
  headersToRecord,
  readResponseBody,
  serializeRequestBody,
  withTimeoutSignal,
} from '../utils.js'
import type { TransportAdapter } from './types.js'

export class FetchAdapter implements TransportAdapter {
  readonly kind = 'fetch' as const

  async send<T>(config: HttpRequestConfig): Promise<HttpResponse<T>> {
    const url = buildRequestUrl(config)
    const headers = { ...config.headers }
    const body = serializeRequestBody(config.data, headers)
    const { signal, cleanup } = withTimeoutSignal(config.signal, config.timeout)

    try {
      const response = await fetch(url, {
        method: config.method ?? 'GET',
        headers,
        body,
        signal,
      })

      const data = await readResponseBody<T>(response, config.responseType ?? 'json')
      const normalized: HttpResponse<T> = {
        data,
        status: response.status,
        statusText: response.statusText,
        headers: headersToRecord(response.headers),
        config,
      }

      if (!response.ok) {
        throw new HttpError(
          `Request failed with status ${response.status}`,
          config,
          normalized,
        )
      }

      return normalized
    } catch (error) {
      if (error instanceof HttpError) {
        throw error
      }

      const message = error instanceof Error ? error.message : 'Network error'
      throw new HttpError(message, config, undefined, error)
    } finally {
      cleanup()
    }
  }
}
