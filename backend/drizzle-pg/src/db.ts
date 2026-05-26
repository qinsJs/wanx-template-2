import { drizzle } from 'drizzle-orm/node-postgres'
import pg from 'pg'
import * as schema from './schema/index.js'

export type PgPool = pg.Pool

function createDatabase(pool: PgPool) {
  return drizzle(pool, { schema })
}

export type PgDatabase = ReturnType<typeof createDatabase>

export type PgTransaction = Parameters<
  Parameters<PgDatabase['transaction']>[0]
>[0]

/** 根 db 或 transaction 回调内的 tx，Repository 均可使用。 */
export type PgDbExecutor = PgDatabase | PgTransaction

export interface PgDatabaseContext {
  readonly pool: PgPool
  readonly db: PgDatabase
  dispose(): Promise<void>
}

export function createPgDatabaseContext(connectionString: string): PgDatabaseContext {
  const pool = new pg.Pool({ connectionString })
  const db = createDatabase(pool)

  return {
    pool,
    db,
    async dispose() {
      await pool.end()
    },
  }
}
