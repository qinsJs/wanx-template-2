import { tokenRepo, userRepo } from 'frontend-repo'
import { ToastError } from '@wanx/web/error'
import type { IUpdateUserInfoParams, IUserResult } from 'contracts'
import type { TokenGetter } from '../../types'
import { toUserResult } from './shared'

async function resolveCurrentUser(getToken: TokenGetter) {
  const token = getToken()
  if (!token) {
    throw new ToastError('未登录')
  }

  const userId = await tokenRepo.getUserIdByToken(token)
  if (!userId) {
    throw new ToastError('登录已失效')
  }

  const user = await userRepo.get(userId)
  if (!user) {
    throw new ToastError('用户不存在')
  }

  return user
}

export async function getUserInfo(getToken: TokenGetter): Promise<IUserResult> {
  return toUserResult(await resolveCurrentUser(getToken))
}

export async function updateUserInfo(
  getToken: TokenGetter,
  params: IUpdateUserInfoParams,
): Promise<IUserResult> {
  const user = await resolveCurrentUser(getToken)

  const updated = await userRepo.update({
    ...user,
    nickname: params.nickname,
    email: params.email,
    phone: params.phone,
    avatarResourceId: params.avatarResourceId,
    updatedAt: new Date().toISOString(),
  })

  if (!updated) {
    throw new ToastError('更新失败')
  }

  return toUserResult(updated)
}
