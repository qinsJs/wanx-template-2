import type { ICreateUserData } from '@wanx/domain'
import type { UserModuleDeps } from '#/modules/user/types.js'

export function createCreateUser(deps: UserModuleDeps) {
  return (data: ICreateUserData) => deps.userRepo.create(data)
}
