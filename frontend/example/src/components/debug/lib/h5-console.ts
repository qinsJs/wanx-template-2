import { ref } from 'vue'

export type H5ConsoleLogLevel = 'log' | 'info' | 'warn' | 'error'

export interface H5ConsoleLogEntry {
  id: number
  level: H5ConsoleLogLevel
  message: string
  timestamp: number
}

export interface H5NetworkEntry {
  id: number
  method: string
  url: string
  status: number | 'pending' | 'error'
  durationMs: number | null
  timestamp: number
  error?: string
}

const MAX_LOGS = 200
const MAX_NETWORK = 100

const logs = ref<H5ConsoleLogEntry[]>([])
const networks = ref<H5NetworkEntry[]>([])

let installed = false
let nextLogId = 1
let nextNetworkId = 1

let rawConsole: Pick<Console, H5ConsoleLogLevel> | null = null
let rawFetch: typeof fetch | null = null
let rawXhrOpen: typeof XMLHttpRequest.prototype.open | null = null
let rawXhrSend: typeof XMLHttpRequest.prototype.send | null = null

function formatArgs(args: unknown[]): string {
  return args
    .map((item) => {
      if (item instanceof Error) {
        return item.stack || item.message
      }
      try {
        return typeof item === 'string' ? item : JSON.stringify(item)
      } catch {
        return String(item)
      }
    })
    .join(' ')
}

function pushLog(level: H5ConsoleLogLevel, args: unknown[]) {
  logs.value.unshift({
    id: nextLogId++,
    level,
    message: formatArgs(args),
    timestamp: Date.now(),
  })

  if (logs.value.length > MAX_LOGS) {
    logs.value.length = MAX_LOGS
  }
}

function pushNetwork(entry: Omit<H5NetworkEntry, 'id'>, id?: number) {
  const networkId = id ?? nextNetworkId++
  networks.value.unshift({
    id: networkId,
    ...entry,
  })

  if (networks.value.length > MAX_NETWORK) {
    networks.value.length = MAX_NETWORK
  }
}

function patchNetworkEntry(id: number, patch: Partial<H5NetworkEntry>) {
  const index = networks.value.findIndex((item) => item.id === id)
  if (index === -1) {
    return
  }

  networks.value[index] = {
    ...networks.value[index]!,
    ...patch,
  }
}

export function installH5Console(): void {
  if (installed || typeof window === 'undefined') {
    return
  }

  installed = true
  rawConsole = {
    log: console.log.bind(console),
    info: console.info.bind(console),
    warn: console.warn.bind(console),
    error: console.error.bind(console),
  }

  ;(['log', 'info', 'warn', 'error'] as const).forEach((level) => {
    console[level] = (...args: unknown[]) => {
      pushLog(level, args)
      rawConsole?.[level](...args)
    }
  })

  rawFetch = window.fetch.bind(window)
  window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const startedAt = Date.now()
    const method = (init?.method || 'GET').toUpperCase()
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url
    const networkId = nextNetworkId++
    pushNetwork(
      {
        method,
        url,
        status: 'pending',
        durationMs: null,
        timestamp: startedAt,
      },
      networkId,
    )

    try {
      const response = await rawFetch!(input, init)
      patchNetworkEntry(networkId, {
        status: response.status,
        durationMs: Date.now() - startedAt,
      })
      return response
    } catch (error) {
      patchNetworkEntry(networkId, {
        status: 'error',
        durationMs: Date.now() - startedAt,
        error: error instanceof Error ? error.message : String(error),
      })
      throw error
    }
  }

  rawXhrOpen = XMLHttpRequest.prototype.open
  rawXhrSend = XMLHttpRequest.prototype.send

  XMLHttpRequest.prototype.open = function (
    method: string,
    url: string | URL,
    async?: boolean,
    username?: string | null,
    password?: string | null,
  ) {
    ;(this as XMLHttpRequest & { __debugMethod?: string; __debugUrl?: string }).__debugMethod =
      method.toUpperCase()
    ;(this as XMLHttpRequest & { __debugMethod?: string; __debugUrl?: string }).__debugUrl =
      String(url)
    return rawXhrOpen!.call(this, method, url, async ?? true, username, password)
  }

  XMLHttpRequest.prototype.send = function (...args: Parameters<XMLHttpRequest['send']>) {
    const xhr = this as XMLHttpRequest & {
      __debugMethod?: string
      __debugUrl?: string
      __debugNetworkId?: number
    }
    const startedAt = Date.now()
    const networkId = nextNetworkId++
    xhr.__debugNetworkId = networkId

    pushNetwork(
      {
        method: xhr.__debugMethod || 'GET',
        url: xhr.__debugUrl || '',
        status: 'pending',
        durationMs: null,
        timestamp: startedAt,
      },
      networkId,
    )

    this.addEventListener('loadend', () => {
      patchNetworkEntry(networkId, {
        status: this.status || 'error',
        durationMs: Date.now() - startedAt,
      })
    })

    this.addEventListener('error', () => {
      patchNetworkEntry(networkId, {
        status: 'error',
        durationMs: Date.now() - startedAt,
        error: 'Network error',
      })
    })

    return rawXhrSend!.apply(this, args)
  }
}

export function uninstallH5Console(): void {
  if (!installed || typeof window === 'undefined') {
    return
  }

  if (rawConsole) {
    console.log = rawConsole.log
    console.info = rawConsole.info
    console.warn = rawConsole.warn
    console.error = rawConsole.error
  }

  if (rawFetch) {
    window.fetch = rawFetch
  }

  if (rawXhrOpen) {
    XMLHttpRequest.prototype.open = rawXhrOpen
  }

  if (rawXhrSend) {
    XMLHttpRequest.prototype.send = rawXhrSend
  }

  installed = false
  rawConsole = null
  rawFetch = null
  rawXhrOpen = null
  rawXhrSend = null
}

export function clearH5ConsoleLogs(): void {
  logs.value = []
}

export function clearH5NetworkLogs(): void {
  networks.value = []
}

export function useH5ConsoleLogs() {
  return logs
}

export function useH5NetworkLogs() {
  return networks
}
