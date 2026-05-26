export function isDebugPanelEnabled(): boolean {
  return import.meta.env.VITE_DEBUG_PANEL === 'true'
}
