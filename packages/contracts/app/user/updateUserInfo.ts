import { z } from 'zod'
import type { IUserResult } from './getUserInfo.js'

export const UpdateUserInfoParamsSchema = z.object({
  nickname: z.string().min(1),
  email: z.string(),
  phone: z.string(),
  avatarResourceId: z.string(),
})

export type IUpdateUserInfoParams = z.infer<typeof UpdateUserInfoParamsSchema>

/** 更新当前登录用户信息。 */
export type updateUserInfo = (params: IUpdateUserInfoParams) => Promise<IUserResult>
