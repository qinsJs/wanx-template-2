import { watch } from 'vue'
import { configureServiceCreation, getServiceMode } from '@/service'
import { isDebugAvailable } from './lib/feature-flags'
import { createActionLogProxy } from './service/action-log-proxy'

let setupDone = false

function ensureDebugSetup(): void {
  if (setupDone || !isDebugAvailable()) {
    return
  }

  setupDone = true

  configureServiceCreation((service) => {
    if (getServiceMode() === 'local') {
      return createActionLogProxy(service, { name: 'LocalService' })
    }
    return service
  })
}

/** debug 模块唯一入口（main.ts 仅调用此函数），须在 initAppService 之前执行 */
export function setupDebug(): void {
  ensureDebugSetup()

  watch(
    () => isDebugAvailable(),
    (available) => {
      if (available) {
        ensureDebugSetup()
      }
    },
  )
}
