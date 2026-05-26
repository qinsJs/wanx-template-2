import { ToastError } from '@wanx/web/error'
import { showSuccess } from '@wanx/web/util'
import { resetAuthBootstrap } from '@/init'
import { getAppService } from '@/service'
import type { AuthFormDeps } from './auth-form-deps'
import { refreshAuthCaptcha } from './refresh-auth-captcha'

export async function submitLoginForm(deps: AuthFormDeps): Promise<void> {
  const { state, auth, user, router, getRedirectTarget } = deps
  const service = getAppService()

  if (!state.form.captchaKey || !state.form.captchaCode) {
    throw new ToastError('请输入验证码')
  }

  state.loading.value = true
  try {
    const result = await service.loginByAccount({
      account: state.form.account.trim(),
      password: state.form.password,
      captchaKey: state.form.captchaKey,
      captchaCode: state.form.captchaCode,
    })

    auth.loginSuccess(result.token)
    user.setUserInfo(await service.getUserInfo())
    resetAuthBootstrap()
    showSuccess('登录成功')
    await router.replace(getRedirectTarget())
  } catch (error) {
    await refreshAuthCaptcha(state)
    throw error
  } finally {
    state.loading.value = false
  }
}
