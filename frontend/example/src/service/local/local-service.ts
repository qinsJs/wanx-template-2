import { getDatabase } from 'frontend-repo'
import type {
  IAuthSessionResult,
  ICompleteUploadParams,
  ICreateUploadSessionParams,
  ICreateUploadSessionResult,
  IFileResourceResult,
  IGetFileResourceParams,
  ILoginByAccountParams,
  ILogoutParams,
  IRegisterByAccountParams,
  IUpdateUserInfoParams,
  IUserResult,
} from 'contracts'
import type { IServiceConfig } from '../legacy/legacy-service'
import type { AppService, TokenGetter } from '../types'
import * as authModule from './modules/auth'
import * as captchaModule from './modules/captcha'
import * as fileResourceModule from './modules/file-resource'
import * as resetDemoDataModule from './modules/reset-demo-data'
import * as uploadModule from './modules/upload'
import * as userModule from './modules/user'

export class LocalService implements AppService {
  constructor(private readonly getToken: TokenGetter) {}

  async init(): Promise<void> {
    await getDatabase()
  }

  async getServiceConfig(): Promise<IServiceConfig> {
    return { AUTH_USE_CAPTCHA: true }
  }

  getCaptcha() {
    return captchaModule.getCaptcha()
  }

  loginByAccount(params: ILoginByAccountParams): Promise<IAuthSessionResult> {
    return authModule.loginByAccount(params)
  }

  registerByAccount(params: IRegisterByAccountParams): Promise<IAuthSessionResult> {
    return authModule.registerByAccount(params)
  }

  logout(params: ILogoutParams): Promise<null> {
    return authModule.logout(params)
  }

  getUserInfo(): Promise<IUserResult> {
    return userModule.getUserInfo(this.getToken)
  }

  updateUserInfo(params: IUpdateUserInfoParams): Promise<IUserResult> {
    return userModule.updateUserInfo(this.getToken, params)
  }

  createUploadToken(params: ICreateUploadSessionParams): Promise<ICreateUploadSessionResult> {
    return uploadModule.createUploadToken(params)
  }

  completeUpload(params: ICompleteUploadParams): Promise<IFileResourceResult> {
    return uploadModule.completeUpload(params)
  }

  getFileResource(params: IGetFileResourceParams): Promise<IFileResourceResult | null> {
    return fileResourceModule.getFileResource(params)
  }

  resetDemoData(): Promise<void> {
    return resetDemoDataModule.resetDemoData()
  }
}

export function createLocalService(getToken: TokenGetter): LocalService {
  return new LocalService(getToken)
}
