import type { ServiceMode } from './types'

export function getServiceMode(): ServiceMode {
  const mode = import.meta.env.VITE_SERVICE_MODE
  if (mode === 'http' || mode === 'local') {
    return mode
  }
  throw new Error(`无效的 VITE_SERVICE_MODE: ${mode}，请在 .env 中设置为 http 或 local`)
}

export function getApiBaseUrl(): string {
  return import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:52611/api'
}

export function getServiceModeLabel(mode: ServiceMode): string {
  return mode === 'http' ? 'HTTP API' : 'Local Mock'
}
