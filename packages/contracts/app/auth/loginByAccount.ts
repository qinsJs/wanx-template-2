import { z } from 'zod'
import { CaptchaInputSchema } from '../captcha/schema.js'

/** 单 token 登录凭证；expiresAt 表示滑动过期后的当前过期时间。 */
export const LoginOutputSchema = z.object({
  token: z.string(),
  expiresAt: z.string(),
  absoluteExpiresAt: z.string(),
})

export const AuthTokenOutputSchema = LoginOutputSchema

export const LoginByAccountInputSchema = CaptchaInputSchema.extend({
  account: z.string().min(1),
  password: z.string().min(1),
})

export type ILoginOutput = z.infer<typeof LoginOutputSchema>
export type IAuthTokenOutput = z.infer<typeof AuthTokenOutputSchema>
export type ILoginByAccountInput = z.infer<typeof LoginByAccountInputSchema>

/** 账号密码登录，创建单 token session。 */
export type loginByAccount = (data: ILoginByAccountInput) => Promise<ILoginOutput>
