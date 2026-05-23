import { AUTH_RESP_CODE } from './auth.js'
import { COMMON_RESP_CODE } from './common.js'

export const RESP_CODE = {
    ...COMMON_RESP_CODE,
    ...AUTH_RESP_CODE,
} as const

export type RespCodeKey = keyof typeof RESP_CODE
export type RespCode = (typeof RESP_CODE)[RespCodeKey]['code']
export type RespMessage = (typeof RESP_CODE)[RespCodeKey]['message']
export type RespDescriptor = (typeof RESP_CODE)[RespCodeKey]
