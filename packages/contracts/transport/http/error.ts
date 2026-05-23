import type { IResp } from './dto.js'

export class RespError extends Error {
    constructor(
        readonly code: string,
        message: string,
        readonly resp?: IResp<unknown>,
    ) {
        super(message)
    }
}