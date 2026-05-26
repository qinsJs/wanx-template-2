/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SERVICE_MODE: 'http' | 'local'
  readonly VITE_API_BASE_URL: string
  readonly VITE_DEBUG_PANEL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
