import { showError } from "../util"


export class ToastError extends Error {
    constructor(message: string) {
        super(message)
    }
}

// 通用错误处理
export function handleMyError(error: unknown) {
    if (error instanceof ToastError) {
        showError(error.message)
    }

    throw error
}