import { z } from 'zod'

export const CaptchaResultSchema = z.object({
  key: z.string(),
  image: z.string(),
})

export type ICaptchaResult = z.infer<typeof CaptchaResultSchema>

/** 获取图形验证码。 */
export type getCaptcha = () => Promise<ICaptchaResult>
