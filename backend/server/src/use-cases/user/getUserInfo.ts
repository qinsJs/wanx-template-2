import type { getUserInfo } from 'contracts'
import { toUserResult } from 'contracts/app/user'
import type { UserUseCaseDeps } from '#/use-cases/deps.js'

export function createGetUserInfo(deps: UserUseCaseDeps): getUserInfo {
  return async () => {
    const user = await deps.userRepo.getById(deps.currentUserId)
    if (!user) {
      throw new Error('USER_NOT_FOUND')
    }

    const auth = await deps.authRepo.getByUserId(user.id)
    if (!auth) {
      throw new Error('AUTH_NOT_FOUND')
    }

    return toUserResult(user, auth)
  }
}
