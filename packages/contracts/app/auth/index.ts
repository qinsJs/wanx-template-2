import type { IHttpRoute } from '../../transport/http/types.js'
import type { loginByAccount } from './loginByAccount.js'
import type { logout } from './logout.js'
import type { registerByAccount } from './registerByAccount.js'

export {
  AuthSessionResultSchema,
  LoginByAccountParamsSchema,
  type IAuthSessionResult,
  type ILoginByAccountParams,
  type loginByAccount,
} from './loginByAccount.js'
export {
  RegisterByAccountParamsSchema,
  type IRegisterByAccountParams,
  type registerByAccount,
} from './registerByAccount.js'
export { LogoutParamsSchema, type ILogoutParams, type logout } from './logout.js'

export interface IAuthAction {
  loginByAccount: loginByAccount
  registerByAccount: registerByAccount
  logout: logout
}

export const AUTH_HTTP = {
  loginByAccount: { path: '/auth/login/account', method: 'POST' },
  registerByAccount: { path: '/auth/register/account', method: 'POST' },
  logout: { path: '/auth/logout', method: 'POST' },
} as const satisfies Record<keyof IAuthAction, IHttpRoute>
