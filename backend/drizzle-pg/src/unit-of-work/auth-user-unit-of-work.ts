import type { IAuthUserUnitOfWork, IAuthUserUnitOfWorkRepositories } from '@wanx/domain'
import type { PgDatabase } from '../db.js'
import { AuthUserRepository } from '../repos/auth-user-repo.js'
import { UserRepository } from '../repos/user-repo.js'

export class DrizzleAuthUserUnitOfWork implements IAuthUserUnitOfWork {
  constructor(private readonly db: PgDatabase) {}

  async transaction<T>(
    handler: (repositories: IAuthUserUnitOfWorkRepositories) => Promise<T>,
  ): Promise<T> {
    return this.db.transaction(async (tx) => {
      const repositories: IAuthUserUnitOfWorkRepositories = {
        userRepo: new UserRepository(tx),
        authUserRepo: new AuthUserRepository(tx),
      }
      return handler(repositories)
    })
  }
}

export function createAuthUserUnitOfWork(db: PgDatabase): IAuthUserUnitOfWork {
  return new DrizzleAuthUserUnitOfWork(db)
}
