import type { Database } from "../../database"
import { STORE_USER_NAME } from "../../database-config"
import type { IUserModel } from "./domain"

const INDEX_ACCOUNT = "index-user-by-account"
const INDEX_CREATED_AT = "index-user-by-created-at"

export interface IUserStoreSchema {
    key: string
    value: IUserModel
    indexes: {
        [INDEX_ACCOUNT]: IUserModel["account"]
        [INDEX_CREATED_AT]: IUserModel["createdAt"]
    }
}

export function initUserStore(db: Database): void {
    if (db.objectStoreNames.contains(STORE_USER_NAME)) {
        return
    }

    const store = db.createObjectStore(STORE_USER_NAME, { keyPath: "id" })
    store.createIndex(INDEX_ACCOUNT, "account", { unique: true })
    store.createIndex(INDEX_CREATED_AT, "createdAt")
}
