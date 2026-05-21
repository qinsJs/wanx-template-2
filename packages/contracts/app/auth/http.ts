import type { IHttpRoute } from '../../../transport/http/route.js'

export const AUTH_HTTP = {
  loginByAccount: { path: '/auth/login/account', method: 'POST' },
  registerByAccount: { path: '/auth/register/account', method: 'POST' },
  logout: { path: '/auth/logout', method: 'POST' },
} as const satisfies Record<string, IHttpRoute>
