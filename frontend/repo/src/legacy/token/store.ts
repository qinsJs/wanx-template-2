import type { Database } from "../../database"
import { STORE_TOKEN_NAME } from "../../database-config"
import type { ITokenModel } from "./domain"

const INDEX_USER_ID = "token-index-user-id"

export interface ITokenStoreSchema {
    key: string
    value: ITokenModel
    indexes: {
        [INDEX_USER_ID]: ITokenModel["userId"]
    }
}

// ******************************************************
// init
// ******************************************************

export function initTokenStore(db: Database): void {
    if (db.objectStoreNames.contains(STORE_TOKEN_NAME)) {
        return
    }

    const store = db.createObjectStore(STORE_TOKEN_NAME, { keyPath: "token" })
    store.createIndex(INDEX_USER_ID, "userId")
}
