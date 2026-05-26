import {
  AUTH_HTTP,
  type IAuthSessionResult,
  type ILoginByAccountParams,
  type ILogoutParams,
  type IRegisterByAccountParams,
} from 'contracts'
import type { AppHttpClient } from '../create-http-client'

export function loginByAccount(client: AppHttpClient, params: ILoginByAccountParams) {
  return client.request<IAuthSessionResult>({
    url: AUTH_HTTP.loginByAccount.path,
    method: AUTH_HTTP.loginByAccount.method,
    data: params,
  })
}

export function registerByAccount(client: AppHttpClient, params: IRegisterByAccountParams) {
  return client.request<IAuthSessionResult>({
    url: AUTH_HTTP.registerByAccount.path,
    method: AUTH_HTTP.registerByAccount.method,
    data: params,
  })
}

export function logout(client: AppHttpClient, params: ILogoutParams) {
  return client.request<null>({
    url: AUTH_HTTP.logout.path,
    method: AUTH_HTTP.logout.method,
    data: params,
  })
}
