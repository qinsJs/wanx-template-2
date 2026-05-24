import type { IUserRepository } from '../user/repository.js'
import type { IAuthUserRepository } from './repository.js'

export interface IAuthUserUnitOfWorkRepositories {
  users: IUserRepository
  authUsers: IAuthUserRepository
}

/**
 * 账号注册这类跨 user/auth 仓储的用例事务。
 *
 * domain 只定义“需要一个事务边界”，不关心底层是 Drizzle、SQLite
 * 还是 Postgres。具体事务由 infra 层实现。
 */
export interface IAuthUserUnitOfWork {
  transaction<T>(
    handler: (repositories: IAuthUserUnitOfWorkRepositories) => Promise<T>,
  ): Promise<T>
}
