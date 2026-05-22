export interface IAuthModel {
    id: string
    userId: string

    account: string
    passwordHash: string

    createdAt: string
    updatedAt: string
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
