import {
  getDatabase,
  createUser,
  userRepo,
  tokenRepo,
  type IUserModel,
} from 'frontend-repo'
import { ToastError } from '@wanx/web/error'
import type {
  IAuthSessionResult,
  ICompleteUploadParams,
  ICreateUploadSessionParams,
  ICreateUploadSessionResult,
  IFileResourceResult,
  IGetFileResourceParams,
  ILoginByAccountParams,
  ILogoutParams,
  IRegisterByAccountParams,
  IUpdateUserInfoParams,
  IUserResult,
} from 'contracts'
import {
  canvasToDataUrl,
  renderCaptchaCanvas,
} from '../legacy/captcha-canvas'
import type { IServiceConfig } from '../legacy/legacy-service'
import type { AppService, TokenGetter } from '../types'
import {
  clearCaptchaSessions,
  saveCaptchaSession,
  verifyCaptchaSession,
} from './captcha-session-store'

const CAPTCHA_TTL_MS = 5 * 60 * 1000

function randomCaptchaCode(length = 4): string {
  const buf = new Uint32Array(length)
  crypto.getRandomValues(buf)
  return Array.from(buf, (value) => String(value % 10)).join('')
}

function toUserResult(user: IUserModel): IUserResult {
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

function assertCaptcha(params: { captchaKey: string; captchaCode: string }) {
  if (!verifyCaptchaSession(params.captchaKey, params.captchaCode)) {
    throw new ToastError('验证码错误或已过期')
  }
}

export class LocalService implements AppService {
  constructor(private readonly getToken: TokenGetter) {}

  async init(): Promise<void> {
    await getDatabase()
  }

  async getServiceConfig(): Promise<IServiceConfig> {
    return { AUTH_USE_CAPTCHA: true }
  }

  async getCaptcha() {
    const code = randomCaptchaCode()
    const key = crypto.randomUUID()
    saveCaptchaSession(key, code, CAPTCHA_TTL_MS)

    const canvas = renderCaptchaCanvas(code)
    return {
      key,
      image: canvasToDataUrl(canvas),
    }
  }

  async loginByAccount(params: ILoginByAccountParams): Promise<IAuthSessionResult> {
    assertCaptcha(params)

    const user = await userRepo.validatePassword(params.account, params.password)
    if (!user) {
      throw new ToastError('账号或密码错误')
    }

    const token = await tokenRepo.signToken({ userId: user.id })
    return { token: token.token }
  }

  async registerByAccount(params: IRegisterByAccountParams): Promise<IAuthSessionResult> {
    assertCaptcha(params)

    const existing = await userRepo.getByAccount(params.account)
    if (existing) {
      throw new ToastError('账号已存在')
    }

    const user = createUser({
      account: params.account,
      password: params.password,
      nickname: params.nickname,
    })
    await userRepo.create(user)

    const token = await tokenRepo.signToken({ userId: user.id })
    return { token: token.token }
  }

  async logout(params: ILogoutParams): Promise<null> {
    await tokenRepo.delete(params.token)
    return null
  }

  async getUserInfo(): Promise<IUserResult> {
    const token = this.getToken()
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

    return toUserResult(user)
  }

  async updateUserInfo(params: IUpdateUserInfoParams): Promise<IUserResult> {
    const token = this.getToken()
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

  async createUploadToken(_params: ICreateUploadSessionParams): Promise<ICreateUploadSessionResult> {
    throw new ToastError('本地模式暂未实现文件上传')
  }

  async completeUpload(_params: ICompleteUploadParams): Promise<IFileResourceResult> {
    throw new ToastError('本地模式暂未实现文件上传')
  }

  async getFileResource(_params: IGetFileResourceParams): Promise<IFileResourceResult | null> {
    throw new ToastError('本地模式暂未实现文件资源查询')
  }

  async resetDemoData(): Promise<void> {
    clearCaptchaSessions()
    await userRepo.clear()
    await tokenRepo.clear()
  }
}

export function createLocalService(getToken: TokenGetter): LocalService {
  return new LocalService(getToken)
}
