import { z } from 'zod'
import { LoginByAccountParamsSchema, type IAuthSessionResult } from './loginByAccount.js'

export const RegisterByAccountParamsSchema = LoginByAccountParamsSchema.extend({
  nickname: z.string().min(1),
  email: z.string().optional(),
  phone: z.string().optional(),
})

export type IRegisterByAccountParams = z.infer<typeof RegisterByAccountParamsSchema>

/** 注册并直接创建单 token session。 */
export type registerByAccount = (params: IRegisterByAccountParams) => Promise<IAuthSessionResult>
