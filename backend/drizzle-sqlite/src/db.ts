import { drizzle } from 'drizzle-orm/libsql'
import { createClient } from '@libsql/client'
import * as schema from './schema/index.js'

export type SqliteClient = ReturnType<typeof createClient>

function createDatabase(client: SqliteClient) {
  return drizzle(client, { schema })
}

export type SqliteDatabase = ReturnType<typeof createDatabase>

export type SqliteTransaction = Parameters<
  Parameters<SqliteDatabase['transaction']>[0]
>[0]

/** 根 db 或 transaction 回调内的 tx，Repository 均可使用。 */
export type SqliteDbExecutor = SqliteDatabase | SqliteTransaction

export interface SqliteDatabaseContext {
  readonly client: SqliteClient
  readonly db: SqliteDatabase
  dispose(): void
}

export function createSqliteDatabaseContext(filename: string): SqliteDatabaseContext {
  const client = createClient({ url: normalizeSqliteUrl(filename) })
  const db = createDatabase(client)

  return {
    client,
    db,
    dispose() {
      client.close()
    },
  }
}

function normalizeSqliteUrl(filename: string): string {
  return filename.startsWith('file:') ? filename : `file:${filename}`
}
