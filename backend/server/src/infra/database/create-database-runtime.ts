import type { IAppRepositories, IAuthUserUnitOfWork } from '@wanx/domain'
import { config } from '#/config/index.js'

export interface DatabaseRuntime {
  repos: IAppRepositories
  authUserUnitOfWork: IAuthUserUnitOfWork
  dispose(): void | Promise<void>
}

export async function createDatabaseRuntime(): Promise<DatabaseRuntime> {
  if (config.database.driver === 'sqlite') {
    const { createRepositories, createSqliteDatabaseContext, createAuthUserUnitOfWork } =
      await import('drizzle-sqlite')
    const database = createSqliteDatabaseContext(config.database.sqlite.file)

    return {
      repos: createRepositories(database.db),
      authUserUnitOfWork: createAuthUserUnitOfWork(database.db),
      dispose() {
        database.dispose()
      },
    }
  }

  if (config.database.driver === 'pg') {
    const url = config.database.pg.url
    if (!url) {
      throw new Error('DATABASE_URL is required when DB_DRIVER=pg')
    }

    const { createRepositories, createPgDatabaseContext, createAuthUserUnitOfWork } =
      await import('drizzle-pg')
    const database = createPgDatabaseContext(url)

    return {
      repos: createRepositories(database.db),
      authUserUnitOfWork: createAuthUserUnitOfWork(database.db),
      dispose() {
        return database.dispose()
      },
    }
  }

  throw new Error(`Unsupported database driver: ${config.database.driver}`)
}
