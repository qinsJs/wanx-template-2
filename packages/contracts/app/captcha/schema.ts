import { z } from 'zod'

export const CaptchaInputSchema = z.object({
  captchaId: z.string().min(1),
  captchaCode: z.string().min(1),
})
