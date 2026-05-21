import { z } from 'zod'

export const CaptchaParamsSchema = z.object({
  captchaKey: z.string().min(1),
  captchaCode: z.string().min(1),
})

export const VerifyCaptchaResultSchema = z.object({
  valid: z.boolean(),
})

export type ICaptchaParams = z.infer<typeof CaptchaParamsSchema>
export type IVerifyCaptchaResult = z.infer<typeof VerifyCaptchaResultSchema>

/** 校验图形验证码。 */
export type verifyCaptcha = (params: ICaptchaParams) => Promise<IVerifyCaptchaResult>
