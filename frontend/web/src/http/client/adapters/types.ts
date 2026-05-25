import type { HttpRequestConfig, HttpResponse, TransportKind } from '../types.js'

export interface TransportAdapter {
  readonly kind: TransportKind
  send<T>(config: HttpRequestConfig): Promise<HttpResponse<T>>
}

export type TransportInput = TransportKind | TransportAdapter
