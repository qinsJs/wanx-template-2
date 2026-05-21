import type { IResp } from './dto.js'
import { RESP_CODE, type RespDescriptor } from './code/index.js'
import { RespError } from './error.js'

export function okk<T>(data: T, message = RESP_CODE.OK.message): IResp<T> {
  return { code: RESP_CODE.OK.code, message, data }
}


export function nok<T = null>(
  descriptor: RespDescriptor,
  message: string = descriptor.message,
  data: T = null as T,
): IResp<T> {
  return { code: descriptor.code, message, data }
}


export function unwrapResp<T>(resp: IResp<T>): T {
  if (resp.code !== RESP_CODE.OK.code) {
    throw new RespError(resp.code, resp.message, resp)
  }
  return resp.data
}
