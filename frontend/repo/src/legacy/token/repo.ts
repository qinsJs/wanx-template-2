import { getDatabase } from "../../database"
import type { Database } from "../../database"
import { STORE_TOKEN_NAME } from "../../database-config"
import { createTokenInfo, type ICreateTokenOptions } from "./factory"
import type { ITokenModel } from "./domain"

type TokenDatabaseGetter = () => Promise<Database>

export class TokenRepo {
    constructor(private readonly getDb: TokenDatabaseGetter = () => getDatabase()) { }

    async get(token: string): Promise<ITokenModel | null> {
        const db = await this.getDb()
        return (await db.get(STORE_TOKEN_NAME, token)) ?? null
    }

    async save(model: ITokenModel): Promise<ITokenModel> {
        const db = await this.getDb()
        await db.put(STORE_TOKEN_NAME, model)
        return model
    }

    async signToken(options: ICreateTokenOptions): Promise<ITokenModel> {
        const model = createTokenInfo(options)

        return this.save(model)
    }

    async getUserIdByToken(token: string): Promise<string | null> {
        return (await this.get(token))?.userId ?? null
    }

    async delete(token: string): Promise<void> {
        const db = await this.getDb()
        await db.delete(STORE_TOKEN_NAME, token)
    }

    async clear(): Promise<void> {
        const db = await this.getDb()
        await db.clear(STORE_TOKEN_NAME)
    }
}

export const tokenRepo = new TokenRepo()
