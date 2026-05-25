import type { IUpdateUserInfoParams } from 'contracts'
import { toUserResult } from 'contracts/app/user'
import type { UserModuleDeps } from '#/modules/user/types.js'
import { appError } from '#/error/factory.js'

export function createUpdateUserInfo(deps: UserModuleDeps) {
  return async (userId: string, params: IUpdateUserInfoParams) => {
    const user = await deps.userRepo.getById(userId)
    if (!user) {
      throw appError.notFound('用户不存在')
    }

    const updated = await deps.userRepo.update({
      ...user,
      nickname: params.nickname,
      email: params.email || null,
      phone: params.phone || null,
      avatarResourceId: params.avatarResourceId || null,
    })

    if (!updated) {
      throw appError.notFound('用户不存在')
    }

    const auth = await deps.authUserRepo.getByUserId(updated.id)
    if (!auth) {
      throw appError.notFound('账号不存在')
    }

    return toUserResult(updated, auth)
  }
}
