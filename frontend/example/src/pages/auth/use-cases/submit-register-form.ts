import { ToastError } from '@wanx/web/error'
import { showSuccess } from '@wanx/web/util'
import { assertAvatarFile, uploadAvatarFile } from '@/lib/upload-avatar'
import { resetAuthBootstrap } from '@/init'
import { getAppService } from '@/service'
import type { AuthFormDeps } from './auth-form-deps'
import { refreshAuthCaptcha } from './refresh-auth-captcha'

export async function submitRegisterForm(deps: AuthFormDeps): Promise<void> {
  const { state, auth, user, router, getRedirectTarget } = deps
  const service = getAppService()

  if (!state.form.captchaKey || !state.form.captchaCode) {
    throw new ToastError('请输入验证码')
  }

  const avatarFile = state.avatarFile.value
  if (avatarFile) {
    assertAvatarFile(avatarFile)
  }

  state.loading.value = true
  try {
    const payload = {
      account: state.form.account.trim(),
      password: state.form.password,
      captchaKey: state.form.captchaKey,
      captchaCode: state.form.captchaCode,
    }

    let avatarResourceId: string | undefined
    if (avatarFile) {
      const avatar = await uploadAvatarFile(service, avatarFile)
      avatarResourceId = avatar.id
    }

    const result = await service.registerByAccount({
      ...payload,
      nickname: state.form.nickname.trim() || '新用户',
      avatarResourceId,
    })

    auth.loginSuccess(result.token)
    user.setUserInfo(await service.getUserInfo())
    resetAuthBootstrap()
    showSuccess('注册成功')
    await router.replace(getRedirectTarget())
  } catch (error) {
    await refreshAuthCaptcha(state)
    throw error
  } finally {
    state.loading.value = false
  }
}
