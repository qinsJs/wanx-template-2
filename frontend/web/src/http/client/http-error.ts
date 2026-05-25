import type { HttpRequestConfig, HttpResponse } from './types.js'

export class HttpError extends Error {
  readonly name = 'HttpError'

  constructor(
    message: string,
    readonly config: HttpRequestConfig,
    readonly response?: HttpResponse<unknown>,
    readonly cause?: unknown,
  ) {
    super(message, cause instanceof Error ? { cause } : undefined)
  }

  get isNetworkError(): boolean {
    return !this.response
  }

  get status(): number | undefined {
    return this.response?.status
  }
}
