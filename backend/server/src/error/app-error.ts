import type { HttpStatusCode, RespDescriptor } from 'contracts'

export class AppError<T = null> extends Error {
  readonly code: RespDescriptor['code']

  constructor(
    readonly descriptor: RespDescriptor,
    message: string = descriptor.message,
    readonly status: HttpStatusCode,
    readonly data: T = null as T,
  ) {
    super(message)
    this.name = 'AppError'
    this.code = descriptor.code
  }
}
