import { createId } from "../../legacy/common"
import type { IUserModel, IUserPublicModel } from "./domain"

export interface ICreateUserOptions {
    account: string
    password: string
    nickname: string
    email?: string
    phone?: string
    avatarResourceId?: string
}

export function createUser(options: ICreateUserOptions): IUserModel {
    const now = new Date().toISOString()

    return {
        id: createId(),
        account: options.account,
        password: options.password,
        nickname: options.nickname,
        email: options.email ?? "",
        phone: options.phone ?? "",
        avatarResourceId: options.avatarResourceId ?? "",
        createdAt: now,
        updatedAt: now,
    }
}

export function toUserPublicModel(model: IUserModel): IUserPublicModel {
    const { password, ...publicModel } = model
    return publicModel
}
