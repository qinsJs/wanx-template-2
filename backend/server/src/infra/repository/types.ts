import type { IAuthUserRepository, IUserRepository } from '@wanx/domain'

/** 应用层 Repository 集合，实现可随 driver 切换（sqlite / pg）。 */
export interface AppRepositories {
  userRepo: IUserRepository
  authUserRepo: IAuthUserRepository
}

export interface RepositoryFactory {
  readonly repos: AppRepositories
  dispose(): Promise<void>
}

export interface CreateRepositoryFactoryOptions {
  driver: 'sqlite' | 'pg'
  sqliteFile?: string
  databaseUrl?: string
}
