import type { UserModuleDeps, UserUseCases } from '#/modules/user/types.js'
import { createGetUserInfo } from '#/modules/user/use-cases/get-user-info.js'
import { createUpdateUserInfo } from '#/modules/user/use-cases/update-user-info.js'

export function createUserUseCases(deps: UserModuleDeps): UserUseCases {
  return {
    getUserInfo: createGetUserInfo(deps),
    updateUserInfo: createUpdateUserInfo(deps),
  }
}
