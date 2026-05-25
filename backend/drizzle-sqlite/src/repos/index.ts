import type { IAppRepositories } from '@wanx/domain'
import type { SqliteDatabase } from '../db.js'
import { AuthUserRepository } from './auth-user-repo.js'
import { UserRepository } from './user-repo.js'

export function createRepositories(db: SqliteDatabase): IAppRepositories {
  return {
    userRepo: new UserRepository(db),
    authUserRepo: new AuthUserRepository(db),
  }
}

export { AuthUserRepository } from './auth-user-repo.js'
export { UserRepository } from './user-repo.js'
