import { z } from 'zod'
import { CaptchaInputSchema } from '../captcha/schema.js'

/** 单 token 登录凭证；expiresAt 表示滑动过期后的当前过期时间。 */
export const AuthTokenOutputSchema = z.object({
  token: z.string(),
  expiresAt: z.string(),
  absoluteExpiresAt: z.string(),
})

export const LoginOutputSchema = AuthTokenOutputSchema

export const TokenInputSchema = z.object({
  token: z.string().min(1),
})

export const LoginByAccountInputSchema = CaptchaInputSchema.extend({
  account: z.string().min(1),
  password: z.string().min(1),
})

export const RegisterByAccountInputSchema = LoginByAccountInputSchema.extend({
  nickname: z.string().min(1),
  email: z.string().optional(),
  phone: z.string().optional(),
})
