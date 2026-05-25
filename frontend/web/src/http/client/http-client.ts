import { resolveTransportAdapter } from './adapters/index.js'
import { HttpError } from './http-error.js'
import type {
  HttpClientHooks,
  HttpClientOptions,
  HttpRequestConfig,
  HttpRequestParams,
} from './types.js'
import { mergeRequestConfig } from './utils.js'

function mergeHooks(
  instanceHooks: HttpClientHooks | undefined,
  requestHooks: Pick<HttpRequestParams, 'beforeReq' | 'onResponse' | 'onError'>,
): HttpClientHooks {
  return {
    beforeReq: requestHooks.beforeReq ?? instanceHooks?.beforeReq,
    onResponse: requestHooks.onResponse ?? instanceHooks?.onResponse,
    onError: requestHooks.onError ?? instanceHooks?.onError,
  }
}

export class TransportHttpClient {
  private hooks: HttpClientHooks
  private defaults: Partial<HttpRequestConfig>
  private transport: HttpClientOptions['transport']

  constructor(options: HttpClientOptions = {}) {
    this.hooks = options.hooks ?? {}
    this.defaults = options.defaults ?? {}
    this.transport = options.transport ?? 'axios'
  }

  setHooks(hooks: HttpClientHooks): void {
    this.hooks = hooks
  }

  setDefaults(defaults: Partial<HttpRequestConfig>): void {
    this.defaults = defaults
  }

  setTransport(transport: HttpClientOptions['transport']): void {
    this.transport = transport
  }

  async request<T>(params: HttpRequestParams): Promise<T> {
    const { beforeReq, onResponse, onError, ...requestConfig } = params
    const hooks = mergeHooks(this.hooks, { beforeReq, onResponse, onError })

    let config = mergeRequestConfig(this.defaults, requestConfig)
    if (hooks.beforeReq) {
      config = await hooks.beforeReq(config)
    }

    const adapter = resolveTransportAdapter(this.transport ?? 'axios')

    try {
      const response = await adapter.send<T>(config)
      if (hooks.onResponse) {
        return await hooks.onResponse(response, config)
      }
      return response.data
    } catch (error) {
      const httpError = error instanceof HttpError
        ? error
        : new HttpError(
            error instanceof Error ? error.message : 'Request failed',
            config,
            undefined,
            error,
          )

      if (hooks.onError) {
        return hooks.onError(httpError, config)
      }

      throw httpError
    }
  }
}

export function createTransportHttpClient(options?: HttpClientOptions): TransportHttpClient {
  return new TransportHttpClient(options)
}
