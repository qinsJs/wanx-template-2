import { getDatabase } from "../../database"
import type { Database } from "../../database"
import { STORE_USER_NAME } from "../../database-config"
import type { IUserModel, IUserPublicModel } from "./domain"
import { toUserPublicModel } from "./factory"

type UserDatabaseGetter = () => Promise<Database>

export class UserRepo {
    constructor(private readonly getDb: UserDatabaseGetter = () => getDatabase()) { }

    async create(model: IUserModel): Promise<IUserModel> {
        const db = await this.getDb()
        await db.add(STORE_USER_NAME, model)
        return model
    }

    async get(id: string): Promise<IUserModel | null> {
        const db = await this.getDb()
        return (await db.get(STORE_USER_NAME, id)) ?? null
    }

    async getByAccount(account: string): Promise<IUserModel | null> {
        const users = await this.list()
        return users.find((user) => user.account === account) ?? null
    }

    async getPublicByAccount(account: string): Promise<IUserPublicModel | null> {
        const user = await this.getByAccount(account)
        return user ? toUserPublicModel(user) : null
    }

    async validatePassword(account: string, password: string): Promise<IUserModel | null> {
        const user = await this.getByAccount(account)

        if (!user || user.password !== password) {
            return null
        }

        return user
    }

    async list(): Promise<IUserModel[]> {
        const db = await this.getDb()
        return db.getAll(STORE_USER_NAME)
    }

    async update(model: IUserModel): Promise<IUserModel | null> {
        const db = await this.getDb()
        const existing = await db.get(STORE_USER_NAME, model.id)

        if (!existing) {
            return null
        }

        await db.put(STORE_USER_NAME, model)
        return model
    }

    async save(model: IUserModel): Promise<IUserModel> {
        const db = await this.getDb()
        await db.put(STORE_USER_NAME, model)
        return model
    }

    async delete(id: string): Promise<void> {
        const db = await this.getDb()
        await db.delete(STORE_USER_NAME, id)
    }

    async clear(): Promise<void> {
        const db = await this.getDb()
        await db.clear(STORE_USER_NAME)
    }
}

export const userRepo = new UserRepo()
