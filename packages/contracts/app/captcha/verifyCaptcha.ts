import { z } from 'zod'

export const CaptchaParamsSchema = z.object({
  captchaKey: z.string().min(1),
  captchaCode: z.string().min(1),
})

export type ICaptchaParams = z.infer<typeof CaptchaParamsSchema>

/** 校验图形验证码（内部行为，不对外暴露 HTTP）。 */
export type verifyCaptcha = (params: ICaptchaParams) => Promise<void>
