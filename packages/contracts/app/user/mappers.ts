import type { IAuthModel, IUserModel } from '@wanx/domain'
import type { IUserResult } from './getUserInfo.js'

/** domain 模型 → API 出参。 */
export function toUserResult(user: IUserModel, auth: IAuthModel): IUserResult {
  return {
    id: user.id,
    account: auth.account,
    email: user.email ?? '',
    phone: user.phone ?? '',
    nickname: user.nickname,
    avatarResourceId: user.avatarResourceId ?? '',
    createdAt: user.createdAt,
  }
}
