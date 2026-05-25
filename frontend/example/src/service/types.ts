import type {
  IAuthAction,
  ICaptchaAction,
  IFileResourceAction,
  IUserAction,
} from 'contracts'
import type { ILegacyService } from './legacy/legacy-service'

export type ServiceMode = 'http' | 'local'

export interface AppService
  extends ILegacyService, ICaptchaAction, IUserAction, IAuthAction, IFileResourceAction {}

export type TokenGetter = () => string | null
