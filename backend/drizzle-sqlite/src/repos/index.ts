import type { IAppRepositories } from '@wanx/domain'
import type { SqliteDatabase } from '../db.js'
import { AuthUserRepository } from './auth-user-repo.js'
import { FileResourceRepository } from './file-resource-repo.js'
import { UserRepository } from './user-repo.js'

export function createRepositories(db: SqliteDatabase): IAppRepositories {
  return {
    userRepo: new UserRepository(db),
    authUserRepo: new AuthUserRepository(db),
    fileResourceRepo: new FileResourceRepository(db),
  }
}

export { AuthUserRepository } from './auth-user-repo.js'
export { FileResourceRepository } from './file-resource-repo.js'
export { UserRepository } from './user-repo.js'
