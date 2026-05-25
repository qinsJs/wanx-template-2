import { createSqliteContext, type SqliteClient, type SqliteDatabase } from 'drizzle-sqlite'
import type { CreateRepositoryFactoryOptions, RepositoryFactory } from '#/infra/repository/types.js'
import { AuthUserRepository } from '#/modules/auth/repo/sqlite/index.js'
import { UserRepository } from '#/modules/user/repo/sqlite/index.js'

class SqliteRepositoryFactory implements RepositoryFactory {
  private readonly client: SqliteClient
  private readonly db: SqliteDatabase

  readonly repos: RepositoryFactory['repos']

  constructor(sqliteFile: string) {
    const { client, db } = createSqliteContext(sqliteFile)
    this.client = client
    this.db = db
    this.repos = {
      userRepo: new UserRepository(this.db),
      authUserRepo: new AuthUserRepository(this.db),
    }
  }

  async dispose(): Promise<void> {
    this.client.close()
  }
}

export function createRepositoryFactory(options: CreateRepositoryFactoryOptions): RepositoryFactory {
  if (options.driver === 'sqlite') {
    if (!options.sqliteFile) {
      throw new Error('sqliteFile is required when driver is sqlite')
    }
    return new SqliteRepositoryFactory(options.sqliteFile)
  }

  if (options.driver === 'pg') {
    throw new Error('PostgreSQL repository factory is not implemented yet')
  }

  throw new Error(`Unsupported database driver: ${options.driver satisfies never}`)
}
