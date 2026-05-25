import type { IAuthUserRepository } from '../auth/repository.js'
import type { IUserRepository } from '../user/repository.js'

/** 应用级 Repository 集合，driver 无关。 */
export interface IAppRepositories {
  userRepo: IUserRepository
  authUserRepo: IAuthUserRepository
}
