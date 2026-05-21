import { z } from 'zod'
import { LoginByAccountInputSchema, type ILoginOutput } from './loginByAccount.js'

export const RegisterByAccountInputSchema = LoginByAccountInputSchema.extend({
  nickname: z.string().min(1),
  email: z.string().optional(),
  phone: z.string().optional(),
})

export type IRegisterByAccountInput = z.infer<typeof RegisterByAccountInputSchema>

/** 注册并直接创建单 token session。 */
export type registerByAccount = (data: IRegisterByAccountInput) => Promise<ILoginOutput>
