export const DEBUG_STORAGE_KEYS = {
  floatPosition: 'WANX-EXAMPLE-DEBUG-FLOAT-POSITION',
  activeTab: 'WANX-EXAMPLE-DEBUG-ACTIVE-TAB',
  featureFlags: 'WANX-EXAMPLE-DEBUG-FEATURE-FLAGS',
} as const

export const DEBUG_TABS = [
  { id: 'overview', label: '概览' },
  { id: 'actions', label: 'Action Log' },
  { id: 'console', label: 'Console' },
  { id: 'switches', label: '开关' },
] as const

export type DebugTabId = (typeof DEBUG_TABS)[number]['id']

export const DEFAULT_DEBUG_TAB: DebugTabId = 'overview'

export function isDebugTabId(value: unknown): value is DebugTabId {
  return DEBUG_TABS.some((tab) => tab.id === value)
}

export type DebugFeatureFlagId = 'enabled' | 'floatingPanel'

export interface DebugFeatureFlagItem {
  id: DebugFeatureFlagId
  label: string
  description: string
}

export const DEBUG_FEATURE_FLAGS: DebugFeatureFlagItem[] = [
  {
    id: 'enabled',
    label: '启用调试',
    description: '通过 localStorage 开启调试能力（.env 关闭时也可启用）',
  },
  {
    id: 'floatingPanel',
    label: '悬浮调试按钮',
    description: '显示右下角悬浮按钮，点击打开调试面板',
  },
]

export const DEBUG_PAGE_NAME = 'debug'
