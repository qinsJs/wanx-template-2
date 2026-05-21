import { z } from 'zod'
import type { ICaptchaParams } from './captchaParams.js'

export const VerifyCaptchaResultSchema = z.object({
  valid: z.boolean(),
})

export type IVerifyCaptchaResult = z.infer<typeof VerifyCaptchaResultSchema>

/** 校验图形验证码。 */
export type verifyCaptcha = (params: ICaptchaParams) => Promise<IVerifyCaptchaResult>
