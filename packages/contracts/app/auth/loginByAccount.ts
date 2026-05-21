import { z } from 'zod'
import { CaptchaParamsSchema } from '../captcha/captchaParams.js'

/** 单 token 登录凭证；expiresAt 表示滑动过期后的当前过期时间。 */
export const AuthSessionResultSchema = z.object({
  token: z.string(),
  expiresAt: z.string(),
  absoluteExpiresAt: z.string(),
})

export const LoginByAccountParamsSchema = CaptchaParamsSchema.extend({
  account: z.string().min(1),
  password: z.string().min(1),
})

export type IAuthSessionResult = z.infer<typeof AuthSessionResultSchema>
export type ILoginByAccountParams = z.infer<typeof LoginByAccountParamsSchema>

/** 账号密码登录，创建单 token session。 */
export type loginByAccount = (params: ILoginByAccountParams) => Promise<IAuthSessionResult>
