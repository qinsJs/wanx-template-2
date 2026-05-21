import { z } from 'zod'

export const UserResultSchema = z.object({
  id: z.string(),
  account: z.string(),
  email: z.string(),
  phone: z.string(),
  nickname: z.string(),
  avatarResourceId: z.string(),
  createdAt: z.string(),
})

export type IUserResult = z.infer<typeof UserResultSchema>

/** 获取当前登录用户信息。 */
export type getUserInfo = () => Promise<IUserResult>
