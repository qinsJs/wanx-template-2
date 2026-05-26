import {
  debugFeatureFlags,
  isDebugActive,
  isDebugAvailable,
  isDebugEnvEnabled,
  isDebugFeatureOn,
  setDebugFeatureFlag,
  useDebugFeatureFlags,
} from './lib/feature-flags'

export {
  debugFeatureFlags,
  isDebugActive,
  isDebugAvailable,
  isDebugEnvEnabled,
  isDebugFeatureOn,
  setDebugFeatureFlag,
  useDebugFeatureFlags,
}

export type { DebugFeatureFlags } from './lib/feature-flags'
export { DEBUG_FEATURE_FLAGS } from './lib/constants'

/** 悬浮调试按钮是否显示 */
export function isDebugPanelEnabled(): boolean {
  return isDebugFeatureOn('floatingPanel')
}
