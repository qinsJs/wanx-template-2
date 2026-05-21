import { z } from 'zod'

export const TokenInputSchema = z.object({
  token: z.string().min(1),
})

export type ITokenInput = z.infer<typeof TokenInputSchema>

/** 登出当前 token。 */
export type logout = (token: string) => Promise<null>
