import type { TransportKind } from '../types.js'
import { AxiosAdapter } from './axios-adapter.js'
import { FetchAdapter } from './fetch-adapter.js'
import type { TransportAdapter, TransportInput } from './types.js'

export type { TransportAdapter, TransportInput } from './types.js'
export { AxiosAdapter } from './axios-adapter.js'
export { FetchAdapter } from './fetch-adapter.js'

const adapterCache = new Map<TransportKind, TransportAdapter>()

export function resolveTransportAdapter(transport: TransportInput = 'axios'): TransportAdapter {
  if (typeof transport === 'object') {
    return transport
  }

  const cached = adapterCache.get(transport)
  if (cached) {
    return cached
  }

  const adapter = transport === 'fetch' ? new FetchAdapter() : new AxiosAdapter()
  adapterCache.set(transport, adapter)
  return adapter
}

export function createTransportAdapter(kind: TransportKind): TransportAdapter {
  return resolveTransportAdapter(kind)
}
