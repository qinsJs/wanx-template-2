import type { ICaptchaAction, IUserAction, IAuthAction, IFileResourceAction } from 'contracts'
import type { ILegacyService } from './legacy/legacy-service'
import { createActionLogProxy } from './legacy/actions-log-proxy'


export type ServiceMode = 'http' | 'local'

export interface IHttpService extends ILegacyService, ICaptchaAction, IUserAction, IAuthAction, IFileResourceAction {
}

let instance: IHttpService | undefined

function createService(): IHttpService {
  switch (import.meta.env.VITE_SERVICE_MODE) {
    case 'local':
      return createActionLogProxy(new LocalService())
    case 'http':
      return new HttpService()
    default:
      throw new Error(`无效的 service mode: ${import.meta.env.VITE_SERVICE_MODE}。请先在 .env 文件中配置 VITE_SERVICE_MODE 。`)
  }
}


export function getHttpService(): IHttpService {
  if (!instance) {
    instance = createService()
  }
  return instance
}
