/**
 * 存在 redis
 */
export interface ITokenStore {
    token: string
    userId: string
    createdAt: string
    updatedAt: string
    expiresAt: string
    absoluteExpiresAt: string
}



export interface IAuthSessionRepository {
    create(data: { userId: string }): Promise<ITokenStore>
    resolve(token: string): Promise<ITokenStore | null>
    renew(session: ITokenStore): Promise<ITokenStore | null>
    delete(token: string): Promise<void>
}
