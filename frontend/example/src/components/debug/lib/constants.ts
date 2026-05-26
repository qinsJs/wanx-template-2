export const DEBUG_STORAGE_KEYS = {
  floatPosition: 'WANX-EXAMPLE-DEBUG-FLOAT-POSITION',
  activeTab: 'WANX-EXAMPLE-DEBUG-ACTIVE-TAB',
} as const

export const DEBUG_TABS = [
  { id: 'overview', label: '概览' },
  { id: 'actions', label: 'Action Log' },
] as const

export type DebugTabId = (typeof DEBUG_TABS)[number]['id']

export const DEFAULT_DEBUG_TAB: DebugTabId = 'overview'

export function isDebugTabId(value: unknown): value is DebugTabId {
  return DEBUG_TABS.some((tab) => tab.id === value)
}
