
import { drizzle } from 'drizzle-orm/libsql'
import { createClient } from '@libsql/client'
import * as schema from './schema/index.js'

export type SqliteClient = ReturnType<typeof createClient>
export type SqliteDatabase = ReturnType<typeof createSqliteDatabase>



export function createSqliteClient(filename: string): SqliteClient {
    return createClient({ url: normalizeSqliteUrl(filename) })
}

export function createSqliteDatabase(filename: string) {
    const client = createSqliteClient(filename)
    return drizzle(client, { schema })
}

export function createSqliteContext(filename: string) {
    const client = createSqliteClient(filename)
    const db = drizzle(client, { schema })
    return { client, db }
}




function normalizeSqliteUrl(filename: string): string {
    return filename.startsWith('file:') ? filename : `file:${filename}`
}