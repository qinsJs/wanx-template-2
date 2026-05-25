import { useAuthStore } from '@/stores'
import { createActionLogProxy } from './legacy/actions-log-proxy'
import { createHttpService } from './http'
import { createLocalService, type LocalService } from './local'
import { getServiceMode } from './config'
import type { AppService, TokenGetter } from './types'

export type { AppService, ServiceMode } from './types'
export { getServiceMode, getApiBaseUrl, getServiceModeLabel } from './config'

let instance: AppService | undefined
let localServiceInstance: LocalService | undefined

function createTokenGetter(): TokenGetter {
  return () => useAuthStore().token || null
}

function createService(): AppService {
  const getToken = createTokenGetter()
  const mode = getServiceMode()

  switch (mode) {
    case 'local': {
      const localService = createLocalService(getToken)
      localServiceInstance = localService
      return createActionLogProxy(localService, { name: 'LocalService' })
    }
    case 'http':
      return createHttpService(getToken)
    default:
      throw new Error(`无效的 service mode: ${mode satisfies never}`)
  }
}

export async function resetLocalDemoData(): Promise<void> {
  if (getServiceMode() !== 'local' || !localServiceInstance) {
    throw new Error('仅 local 模式可清空本地数据')
  }
  await localServiceInstance.resetDemoData()
}

export function getAppService(): AppService {
  if (!instance) {
    instance = createService()
  }
  return instance
}

/** @deprecated 使用 getAppService */
export const getHttpService = getAppService
