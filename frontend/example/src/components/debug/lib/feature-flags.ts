import { ref } from 'vue'
import { DEBUG_STORAGE_KEYS, type DebugFeatureFlagId } from './constants'

export interface DebugFeatureFlags {
  enabled: boolean
  floatingPanel: boolean
}

function isEnvDebugEnabled(): boolean {
  return import.meta.env.VITE_DEBUG_PANEL === 'true'
}

function loadFlags(): DebugFeatureFlags {
  const envEnabled = isEnvDebugEnabled()

  try {
    const raw = localStorage.getItem(DEBUG_STORAGE_KEYS.featureFlags)
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<DebugFeatureFlags>
      return {
        enabled: typeof parsed.enabled === 'boolean' ? parsed.enabled : envEnabled,
        floatingPanel: typeof parsed.floatingPanel === 'boolean' ? parsed.floatingPanel : true,
      }
    }
  } catch {
    // ignore invalid cache
  }

  return {
    enabled: envEnabled,
    floatingPanel: true,
  }
}

function saveFlags(flags: DebugFeatureFlags): void {
  localStorage.setItem(DEBUG_STORAGE_KEYS.featureFlags, JSON.stringify(flags))
}

export const debugFeatureFlags = ref<DebugFeatureFlags>(loadFlags())

export function isDebugEnvEnabled(): boolean {
  return isEnvDebugEnabled()
}

/** .env 或 localStorage「启用调试」任一开启 */
export function isDebugAvailable(): boolean {
  return isDebugEnvEnabled() || debugFeatureFlags.value.enabled
}

export function isDebugActive(): boolean {
  return isDebugAvailable()
}

export function isDebugFeatureOn(flag: DebugFeatureFlagId): boolean {
  if (flag === 'enabled') {
    return debugFeatureFlags.value.enabled
  }

  if (!isDebugAvailable()) {
    return false
  }

  return debugFeatureFlags.value[flag]
}

export function setDebugFeatureFlag(flag: DebugFeatureFlagId, value: boolean): void {
  debugFeatureFlags.value = {
    ...debugFeatureFlags.value,
    [flag]: value,
  }
  saveFlags(debugFeatureFlags.value)
}

export function useDebugFeatureFlags() {
  return debugFeatureFlags
}
