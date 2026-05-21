import type { IHttpRoute } from '../../transport/http/types.js'
import type { loginByAccount } from './loginByAccount.js'
import type { logout } from './logout.js'
import type { registerByAccount } from './registerByAccount.js'

export {
  AuthTokenOutputSchema,
  LoginByAccountInputSchema,
  LoginOutputSchema,
  type IAuthTokenOutput,
  type ILoginByAccountInput,
  type ILoginOutput,
  type loginByAccount,
} from './loginByAccount.js'
export {
  RegisterByAccountInputSchema,
  type IRegisterByAccountInput,
  type registerByAccount,
} from './registerByAccount.js'
export { TokenInputSchema, type ITokenInput, type logout } from './logout.js'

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
