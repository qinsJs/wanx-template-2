import { openDB } from "idb"
import type { IDBPDatabase } from "idb"
import { runDatabaseInitHooks } from "./database-hooks"
import { initStores } from "./database-init-store"
import { DB_NAME, DB_VERSION } from "./database-config"
import type { DatabaseSchema } from "./database-types"


export type Database = IDBPDatabase<DatabaseSchema>

let instance: Promise<Database> | null = null

export async function getDatabase(): Promise<Database> {
    if (instance) {
        return instance
    }
    instance = openDB(DB_NAME, DB_VERSION, {
        upgrade(db, oldVersion, newVersion, transaction, event) {
            initStores(db)
            runDatabaseInitHooks({ db, oldVersion, newVersion, transaction, event })
        }
    })
    return instance
}
