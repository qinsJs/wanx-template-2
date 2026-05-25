import type { HttpQueryValue, HttpRequestConfig } from './types.js'

function isAbsoluteUrl(url: string): boolean {
  return /^https?:\/\//i.test(url)
}

function trimTrailingSlash(value: string): string {
  return value.replace(/\/+$/, '')
}

function trimLeadingSlash(value: string): string {
  return value.replace(/^\/+/, '')
}

export function joinUrl(baseURL: string | undefined, url: string): string {
  if (!baseURL || isAbsoluteUrl(url)) {
    return url
  }

  return `${trimTrailingSlash(baseURL)}/${trimLeadingSlash(url)}`
}

export function appendQueryParams(url: string, params?: Record<string, HttpQueryValue>): string {
  if (!params) {
    return url
  }

  const searchParams = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) {
      continue
    }
    searchParams.append(key, String(value))
  }

  const query = searchParams.toString()
  if (!query) {
    return url
  }

  return `${url}${url.includes('?') ? '&' : '?'}${query}`
}

export function mergeRequestConfig(
  defaults: Partial<HttpRequestConfig> | undefined,
  config: HttpRequestConfig,
): HttpRequestConfig {
  return {
    method: 'GET',
    responseType: 'json',
    ...defaults,
    ...config,
    headers: {
      ...defaults?.headers,
      ...config.headers,
    },
    params: {
      ...defaults?.params,
      ...config.params,
    },
  }
}

export function buildRequestUrl(config: HttpRequestConfig): string {
  return appendQueryParams(joinUrl(config.baseURL, config.url), config.params)
}

export function headersToRecord(headers: Headers): Record<string, string> {
  const result: Record<string, string> = {}
  headers.forEach((value, key) => {
    result[key] = value
  })
  return result
}

export function isPlainObject(value: unknown): value is Record<string, unknown> {
  return Object.prototype.toString.call(value) === '[object Object]'
}

export async function readResponseBody<T>(
  response: Response,
  responseType: HttpRequestConfig['responseType'],
): Promise<T> {
  switch (responseType) {
    case 'text':
      return (await response.text()) as T
    case 'blob':
      return (await response.blob()) as T
    case 'arraybuffer':
      return (await response.arrayBuffer()) as T
    case 'json':
    default: {
      const text = await response.text()
      if (!text) {
        return undefined as T
      }
      return JSON.parse(text) as T
    }
  }
}

export function serializeRequestBody(data: unknown, headers: Record<string, string>): BodyInit | undefined {
  if (data === undefined || data === null) {
    return undefined
  }

  if (
    typeof data === 'string' ||
    data instanceof Blob ||
    data instanceof ArrayBuffer ||
    data instanceof FormData ||
    data instanceof URLSearchParams ||
    ArrayBuffer.isView(data)
  ) {
    return data as BodyInit
  }

  if (!headers['Content-Type'] && !headers['content-type']) {
    headers['Content-Type'] = 'application/json'
  }

  return JSON.stringify(data)
}

export function withTimeoutSignal(
  signal: AbortSignal | undefined,
  timeout: number | undefined,
): { signal?: AbortSignal; cleanup: () => void } {
  if (!timeout || timeout <= 0) {
    return { signal, cleanup: () => {} }
  }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(new DOMException('Timeout', 'TimeoutError')), timeout)

  const abortFromParent = () => controller.abort(signal?.reason)
  signal?.addEventListener('abort', abortFromParent)

  return {
    signal: controller.signal,
    cleanup: () => {
      clearTimeout(timer)
      signal?.removeEventListener('abort', abortFromParent)
    },
  }
}
