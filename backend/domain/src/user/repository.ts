import type { IBasicModel } from "../model/basic.js"

export interface IUserModel extends IBasicModel {
    id: string
    avatarResourceId: string | null
    nickname: string
    email: string | null
    phone: string | null
}

export interface ICreateUserData {
    nickname: string
    email?: string
    phone?: string
    avatarResourceId?: string | null
}

export interface IUserRepository {
    create(data: ICreateUserData): Promise<IUserModel>
    getById(id: string): Promise<IUserModel | null>
    getByEmail(email: string): Promise<IUserModel | null>
    getByPhone(phone: string): Promise<IUserModel | null>
    update(model: IUserModel): Promise<IUserModel | null>
    deleteById(id: string): Promise<void>
}
