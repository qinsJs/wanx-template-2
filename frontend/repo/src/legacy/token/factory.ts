import { createId } from "../common"
import type { ITokenModel } from "./domain"

// ******************************************************
// 辅助函数 / 工具函数
// ******************************************************

export interface ICreateTokenOptions {
    userId: string
}

export const createTokenInfo = (options: ICreateTokenOptions): ITokenModel => {

    const now = new Date().toISOString()

    return {
        token: createId(),
        userId: options.userId,
        createdAt: now,
        updatedAt: now,
    }
}
