import type { IDBPTransaction, StoreNames } from "idb"
import type { Database } from "./database"
import type { DatabaseSchema } from "./database-types"

export type DatabaseInitTransaction = IDBPTransaction<DatabaseSchema, StoreNames<DatabaseSchema>[], "versionchange">

export interface DatabaseInitHookContext {
    db: Database
    oldVersion: number
    newVersion: number | null
    transaction: DatabaseInitTransaction
    event: IDBVersionChangeEvent
}

export type DatabaseInitHook = (context: DatabaseInitHookContext) => void

const initHooks = new Set<DatabaseInitHook>()

export function registerDatabaseInitHook(hook: DatabaseInitHook): () => void {
    initHooks.add(hook)

    return () => {
        initHooks.delete(hook)
    }
}

export function runDatabaseInitHooks(context: DatabaseInitHookContext): void {
    for (const hook of initHooks) {
        hook(context)
    }
}
