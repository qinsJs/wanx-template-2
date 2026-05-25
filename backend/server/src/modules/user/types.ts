import type { getUserInfo, updateUserInfo } from 'contracts'
import type { IAppRepositories } from '@wanx/domain'

export interface UserUseCases {
  getUserInfo: (userId: string) => ReturnType<getUserInfo>
  updateUserInfo: (userId: string, params: Parameters<updateUserInfo>[0]) => ReturnType<updateUserInfo>
}

export type UserModuleDeps = Pick<IAppRepositories, 'userRepo' | 'authUserRepo'>
