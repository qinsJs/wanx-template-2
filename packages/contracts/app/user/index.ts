import type { IHttpRoute } from '../../transport/http/types.js'
import type { getUserInfo } from './getUserInfo.js'
import type { updateUserInfo } from './updateUserInfo.js'

export { UserResultSchema, type IUserResult, type getUserInfo } from './getUserInfo.js'
export {
  UpdateUserInfoParamsSchema,
  type IUpdateUserInfoParams,
  type updateUserInfo,
} from './updateUserInfo.js'
export { toUserResult } from './mappers.js'

export interface IUserAction {
  getUserInfo: getUserInfo
  updateUserInfo: updateUserInfo
}

export const USER_HTTP = {
  getUserInfo: { path: '/user/me', method: 'GET' },
  updateUserInfo: { path: '/user/me', method: 'PATCH' },
} as const satisfies Record<keyof IUserAction, IHttpRoute>
