import {
  AUTH_HTTP,
  CAPTCHA_HTTP,
  FILE_RESOURCE_HTTP,
  USER_HTTP,
  type IAuthSessionResult,
  type ICompleteUploadParams,
  type ICreateUploadSessionParams,
  type ICreateUploadSessionResult,
  type IFileResourceResult,
  type IGetFileResourceParams,
  type ILoginByAccountParams,
  type ILogoutParams,
  type IRegisterByAccountParams,
  type IUpdateUserInfoParams,
  type IUserResult,
} from 'contracts'
import type { IServiceConfig } from '../legacy/legacy-service'
import { createAppHttpClient } from './create-http-client'
import type { AppService, TokenGetter } from '../types'

export class HttpService implements AppService {
  private readonly client

  constructor(private readonly getToken: TokenGetter) {
    this.client = createAppHttpClient(this.getToken)
  }

  async init(): Promise<void> {}

  async getServiceConfig(): Promise<IServiceConfig> {
    return { AUTH_USE_CAPTCHA: true }
  }

  getCaptcha() {
    return this.client.request<Awaited<ReturnType<AppService['getCaptcha']>>>({
      url: CAPTCHA_HTTP.getCaptcha.path,
      method: CAPTCHA_HTTP.getCaptcha.method,
    })
  }

  loginByAccount(params: ILoginByAccountParams) {
    return this.client.request<IAuthSessionResult>({
      url: AUTH_HTTP.loginByAccount.path,
      method: AUTH_HTTP.loginByAccount.method,
      data: params,
    })
  }

  registerByAccount(params: IRegisterByAccountParams) {
    return this.client.request<IAuthSessionResult>({
      url: AUTH_HTTP.registerByAccount.path,
      method: AUTH_HTTP.registerByAccount.method,
      data: params,
    })
  }

  logout(params: ILogoutParams) {
    return this.client.request<null>({
      url: AUTH_HTTP.logout.path,
      method: AUTH_HTTP.logout.method,
      data: params,
    })
  }

  getUserInfo() {
    return this.client.request<IUserResult>({
      url: USER_HTTP.getUserInfo.path,
      method: USER_HTTP.getUserInfo.method,
    })
  }

  updateUserInfo(params: IUpdateUserInfoParams) {
    return this.client.request<IUserResult>({
      url: USER_HTTP.updateUserInfo.path,
      method: USER_HTTP.updateUserInfo.method,
      data: params,
    })
  }

  createUploadToken(params: ICreateUploadSessionParams) {
    return this.client.request<ICreateUploadSessionResult>({
      url: FILE_RESOURCE_HTTP.createUploadToken.path,
      method: FILE_RESOURCE_HTTP.createUploadToken.method,
      data: params,
    })
  }

  completeUpload(params: ICompleteUploadParams) {
    return this.client.request<IFileResourceResult>({
      url: FILE_RESOURCE_HTTP.completeUpload.path.replace(':uploadId', params.uploadId),
      method: FILE_RESOURCE_HTTP.completeUpload.method,
      data: params,
    })
  }

  getFileResource(params: IGetFileResourceParams) {
    return this.client.request<IFileResourceResult | null>({
      url: FILE_RESOURCE_HTTP.getFileResource.path.replace(':id', params.id),
      method: FILE_RESOURCE_HTTP.getFileResource.method,
    })
  }
}

export function createHttpService(getToken: TokenGetter): HttpService {
  return new HttpService(getToken)
}
