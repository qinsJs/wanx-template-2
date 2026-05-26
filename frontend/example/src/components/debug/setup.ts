import { configureServiceCreation, getServiceMode } from '@/service'
import { isDebugPanelEnabled } from './config'
import { createActionLogProxy } from './action-log-proxy'

export function setupDebug(): void {
  if (!isDebugPanelEnabled()) {
    return
  }

  configureServiceCreation((service) => {
    if (getServiceMode() === 'local') {
      return createActionLogProxy(service, { name: 'LocalService' })
    }
    return service
  })
}
