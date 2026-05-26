import { useAuthStore } from '@/stores'
import { createHttpService } from './http'
import { createLocalService } from './local'
import { getServiceMode } from './config'
import type { AppService, TokenGetter } from './types'

export type { AppService, ServiceMode } from './types'
export { getServiceMode, getApiBaseUrl, getServiceModeLabel } from './config'

type ServiceCreator = (service: AppService) => AppService

let instance: AppService | undefined
let serviceCreator: ServiceCreator | undefined

function createTokenGetter(): TokenGetter {
  return () => useAuthStore().token || null
}

function createService(): AppService {
  const getToken = createTokenGetter()
  const mode = getServiceMode()

  const service =
    mode === 'local' ? createLocalService(getToken) : createHttpService(getToken)

  return serviceCreator ? serviceCreator(service) : service
}

export function configureServiceCreation(creator: ServiceCreator | undefined): void {
  serviceCreator = creator
  instance = undefined
}

export function getAppService(): AppService {
  if (!instance) {
    instance = createService()
  }
  return instance
}

/** @deprecated 使用 getAppService */
export const getHttpService = getAppService
