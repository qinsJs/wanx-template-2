import { createUser, tokenRepo, userRepo } from 'frontend-repo'
import { ToastError } from '@wanx/web/error'
import type {
  IAuthSessionResult,
  ILoginByAccountParams,
  ILogoutParams,
  IRegisterByAccountParams,
} from 'contracts'
import { assertCaptcha } from './captcha'

export async function loginByAccount(params: ILoginByAccountParams): Promise<IAuthSessionResult> {
  assertCaptcha(params)

  const user = await userRepo.validatePassword(params.account, params.password)
  if (!user) {
    throw new ToastError('账号或密码错误')
  }

  const token = await tokenRepo.signToken({ userId: user.id })
  return { token: token.token }
}

export async function registerByAccount(
  params: IRegisterByAccountParams,
): Promise<IAuthSessionResult> {
  assertCaptcha(params)

  const existing = await userRepo.getByAccount(params.account)
  if (existing) {
    throw new ToastError('账号已存在')
  }

  const user = createUser({
    account: params.account,
    password: params.password,
    nickname: params.nickname,
    avatarResourceId: params.avatarResourceId,
  })
  await userRepo.create(user)

  const token = await tokenRepo.signToken({ userId: user.id })
  return { token: token.token }
}

export async function logout(params: ILogoutParams): Promise<null> {
  await tokenRepo.delete(params.token)
  return null
}
