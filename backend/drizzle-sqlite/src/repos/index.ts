import type { IAuthUserRepository, IUserRepository } from '@wanx/domain'
import type { SqliteDatabase } from '../db.js'
import { AuthUserRepository } from './auth-user-repo.js'
import { UserRepository } from './user-repo.js'

export interface SqliteRepositories {
  userRepo: IUserRepository
  authUserRepo: IAuthUserRepository
}

export function createRepositories(db: SqliteDatabase): SqliteRepositories {
  return {
    userRepo: new UserRepository(db),
    authUserRepo: new AuthUserRepository(db),
  }
}

export { AuthUserRepository } from './auth-user-repo.js'
export { UserRepository } from './user-repo.js'
