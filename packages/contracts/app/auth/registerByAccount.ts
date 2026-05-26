import { z } from 'zod'
import { LoginByAccountParamsSchema, type IAuthSessionResult } from './loginByAccount.js'

export const RegisterByAccountParamsSchema = LoginByAccountParamsSchema.extend({
  nickname: z.string().min(1),
  avatarResourceId: z.string().min(1).optional(),
})

export type IRegisterByAccountParams = z.infer<typeof RegisterByAccountParamsSchema>

/** 注册并直接创建单 token session。 */
export type registerByAccount = (params: IRegisterByAccountParams) => Promise<IAuthSessionResult>
