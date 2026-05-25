import { toUserResult } from 'contracts/app/user'
import type { GetUserInfoHandler, UserModuleDeps } from '#/modules/user/types.js'
import { appError } from '#/error/factory.js'

export function createGetUserInfo(deps: UserModuleDeps): GetUserInfoHandler {
  return (ctx) => async () => {
    const user = await deps.userRepo.getById(ctx.userId)
    if (!user) {
      throw appError.notFound('用户不存在')
    }

    const auth = await deps.authUserRepo.getByUserId(user.id)
    if (!auth) {
      throw appError.notFound('账号不存在')
    }

    return toUserResult(user, auth)
  }
}
