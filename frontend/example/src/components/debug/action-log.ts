import { ref } from 'vue'

export type ActionLogType = 'call' | 'return' | 'error'

export interface ActionLogEntry {
  id: number
  timestamp: number
  action: string
  type: ActionLogType
  payload: unknown
}

const MAX_LOGS = 100

const logs = ref<ActionLogEntry[]>([])
let nextId = 1

export function pushActionLog(
  action: string,
  type: ActionLogType,
  payload: unknown,
): void {
  logs.value.unshift({
    id: nextId++,
    timestamp: Date.now(),
    action,
    type,
    payload,
  })

  if (logs.value.length > MAX_LOGS) {
    logs.value.length = MAX_LOGS
  }
}

export function clearActionLogs(): void {
  logs.value = []
}

export function useActionLogs() {
  return logs
}
