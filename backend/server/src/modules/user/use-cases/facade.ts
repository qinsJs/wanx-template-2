import type { UserModuleDeps, UserModuleFacade } from '#/modules/user/types.js'
import { createCreateUser } from '#/modules/user/use-cases/create-user.js'

export function createUserFacade(deps: UserModuleDeps): UserModuleFacade {
  return {
    createUser: createCreateUser(deps),
  }
}
