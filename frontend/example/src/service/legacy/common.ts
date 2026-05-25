import { showError } from "app-base"


/**
 * 分页
 */
export interface IPagination {
    page: number
    size: number
    total: number
}

export class LocalServiceError extends Error {
    constructor(message: string) {
        super(message)
    }
}

export function createToastError(message: string) {
    showError(message)
    return new LocalServiceError(message)
}