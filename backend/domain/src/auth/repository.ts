import type { IBasicModel } from "../model/basic.js"

export interface IAuthModel extends IBasicModel {
    id: string
    userId: string
    account: string
    passwordHash: string
}

export interface ICreateAuthData {
    userId: string
    account: string
    password: string
}

export interface IAuthUserRepository {
    create(data: ICreateAuthData): Promise<IAuthModel>
    getByAccount(account: string): Promise<IAuthModel | null>
    getByUserId(userId: string): Promise<IAuthModel | null>
    validatePassword(account: string, password: string): Promise<IAuthModel | null>
}
