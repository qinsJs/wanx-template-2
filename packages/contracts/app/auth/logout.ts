import { z } from 'zod'

export const LogoutParamsSchema = z.object({
  token: z.string().min(1),
})

export type ILogoutParams = z.infer<typeof LogoutParamsSchema>

/** 登出当前 token。 */
export type logout = (params: ILogoutParams) => Promise<null>
