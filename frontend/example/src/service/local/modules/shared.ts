import type { IUserModel } from 'frontend-repo'
import type { IUserResult } from 'contracts'

export const CAPTCHA_TTL_MS = 5 * 60 * 1000
export const UPLOAD_SESSION_TTL_MS = 60 * 60 * 1000

export function toUserResult(user: IUserModel): IUserResult {
  return {
    id: user.id,
    account: user.account,
    email: user.email,
    phone: user.phone,
    nickname: user.nickname,
    avatarResourceId: user.avatarResourceId,
    createdAt: user.createdAt,
  }
}

export function createLocalId(): string {
  return crypto.randomUUID()
}

export function randomCaptchaCode(length = 4): string {
  const buf = new Uint32Array(length)
  crypto.getRandomValues(buf)
  return Array.from(buf, (value) => String(value % 10)).join('')
}
