/** @deprecated 旧版 Axios hooks client，请逐步迁移到 `@wanx/web/http/client` */
export * from './legacy.js'

/** 可切换 axios / fetch 的新版 HTTP client */
export * as transportHttp from './client/index.js'

export {
  TransportHttpClient,
  createTransportHttpClient,
  HttpError,
  AxiosAdapter,
  FetchAdapter,
  resolveTransportAdapter,
  createTransportAdapter,
} from './client/index.js'

export type {
  HttpClientHooks,
  HttpClientOptions,
  HttpMethod,
  HttpQueryValue,
  HttpRequestConfig,
  HttpRequestParams,
  HttpResponse,
  HttpResponseType,
  TransportKind,
  TransportAdapter,
  TransportInput,
} from './client/index.js'
