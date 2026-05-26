import { USER_HTTP, type IUpdateUserInfoParams, type IUserResult } from 'contracts'
import type { AppHttpClient } from '../create-http-client'

export function getUserInfo(client: AppHttpClient) {
  return client.request<IUserResult>({
    url: USER_HTTP.getUserInfo.path,
    method: USER_HTTP.getUserInfo.method,
  })
}

export function updateUserInfo(client: AppHttpClient, params: IUpdateUserInfoParams) {
  return client.request<IUserResult>({
    url: USER_HTTP.updateUserInfo.path,
    method: USER_HTTP.updateUserInfo.method,
    data: params,
  })
}
