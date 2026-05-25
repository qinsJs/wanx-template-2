import type { getUserInfo, updateUserInfo } from 'contracts'
import type { IAppRepositories, ICreateUserData, IUserModel } from '@wanx/domain'

export interface UserModuleFacade {
  createUser(data: ICreateUserData): Promise<IUserModel>
}

export interface UserUseCases {
  getUserInfo: (userId: string) => ReturnType<getUserInfo>
  updateUserInfo: (userId: string, params: Parameters<updateUserInfo>[0]) => ReturnType<updateUserInfo>
}

export type UserModuleDeps = Pick<IAppRepositories, 'userRepo' | 'authUserRepo'>
