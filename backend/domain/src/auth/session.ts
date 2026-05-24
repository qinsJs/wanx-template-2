export interface IAuthSession {
    /**
     * session id，通常是 uuid
     */
    id: string

    /**
     * 登录用户 ID
     */
    userId: string

    /**
     * 登录来源，可选
     */
    platform?: 'app' | 'admin'

    /**
     * 登录设备信息，可选
     */
    userAgent?: string

    /**
     * 登录 IP，可选
     */
    ip?: string

    /**
     * 创建时间
     */
    createdAt: number


    /**
     * 过期时间
     */
    expireAt: number

    /**
     * 最后活跃时间
     */
    // lastActiveAt: number 
}


export interface IAuthSessionStore {
    create(session: IAuthSession): Promise<void>

    get(sessionId: string): Promise<IAuthSession | null>

    // refresh(sessionId: string, expireAt: number): Promise<void>

    delete(sessionId: string): Promise<void>

    deleteAllByUserId(userId: string): Promise<void>
}