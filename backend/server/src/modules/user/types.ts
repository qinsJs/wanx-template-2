import type { ICreateUserData, IUserModel } from '@wanx/domain'
import type { RequestAuthContext } from '#/middleware/require-auth.js'

export type { RequestAuthContext } from '#/middleware/require-auth.js'

export interface UserModuleFacade {
  createUser(data: ICreateUserData): Promise<IUserModel>
}

export interface UserUseCases {
  getUserInfo: import('contracts').getUserInfo
  updateUserInfo: import('contracts').updateUserInfo
}

export interface UserModuleDeps {
  userRepo: import('@wanx/domain').IUserRepository
  authUserRepo: import('@wanx/domain').IAuthUserRepository
}

export type GetUserInfoHandler = (ctx: RequestAuthContext) => UserUseCases['getUserInfo']
export type UpdateUserInfoHandler = (ctx: RequestAuthContext) => UserUseCases['updateUserInfo']
