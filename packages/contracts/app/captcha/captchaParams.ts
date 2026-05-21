import { z } from 'zod'

export const CaptchaParamsSchema = z.object({
  captchaKey: z.string().min(1),
  captchaCode: z.string().min(1),
})

export type ICaptchaParams = z.infer<typeof CaptchaParamsSchema>
