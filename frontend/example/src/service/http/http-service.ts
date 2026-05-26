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
import { createAppHttpClient } from './create-http-client'
import * as authModule from './modules/auth'
import * as captchaModule from './modules/captcha'
import * as fileResourceModule from './modules/file-resource'
import type { AppHttpClient } from './create-http-client'
import * as uploadModule from './modules/upload'
import * as userModule from './modules/user'

export class HttpService implements AppService {
  private readonly client: AppHttpClient

  constructor(getToken: TokenGetter) {
    this.client = createAppHttpClient(getToken)
  }

  async init(): Promise<void> {}

  async getServiceConfig(): Promise<IServiceConfig> {
    return { AUTH_USE_CAPTCHA: true }
  }

  getCaptcha() {
    return captchaModule.getCaptcha(this.client)
  }

  loginByAccount(params: ILoginByAccountParams): Promise<IAuthSessionResult> {
    return authModule.loginByAccount(this.client, params)
  }

  registerByAccount(params: IRegisterByAccountParams): Promise<IAuthSessionResult> {
    return authModule.registerByAccount(this.client, params)
  }

  logout(params: ILogoutParams): Promise<null> {
    return authModule.logout(this.client, params)
  }

  getUserInfo(): Promise<IUserResult> {
    return userModule.getUserInfo(this.client)
  }

  updateUserInfo(params: IUpdateUserInfoParams): Promise<IUserResult> {
    return userModule.updateUserInfo(this.client, params)
  }

  createUploadToken(params: ICreateUploadSessionParams): Promise<ICreateUploadSessionResult> {
    return uploadModule.createUploadToken(this.client, params)
  }

  completeUpload(params: ICompleteUploadParams): Promise<IFileResourceResult> {
    return uploadModule.completeUpload(this.client, params)
  }

  getFileResource(params: IGetFileResourceParams): Promise<IFileResourceResult | null> {
    return fileResourceModule.getFileResource(this.client, params)
  }
}

export function createHttpService(getToken: TokenGetter): HttpService {
  return new HttpService(getToken)
}
