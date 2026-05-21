import type { z } from 'zod'
import type {
  AuthTokenOutputSchema,
  LoginByAccountInputSchema,
  LoginOutputSchema,
  RegisterByAccountInputSchema,
  TokenInputSchema,
} from './schema.js'

export type IAuthTokenOutput = z.infer<typeof AuthTokenOutputSchema>
export type ILoginOutput = z.infer<typeof LoginOutputSchema>
export type ITokenInput = z.infer<typeof TokenInputSchema>
export type ILoginByAccountInput = z.infer<typeof LoginByAccountInputSchema>
export type IRegisterByAccountInput = z.infer<typeof RegisterByAccountInputSchema>
