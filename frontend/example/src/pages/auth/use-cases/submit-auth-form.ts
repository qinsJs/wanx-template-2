import type { RouteLocationNormalizedLoaded, Router } from 'vue-router'
import { handleMyError, ToastError } from '@wanx/web/error'
import { showSuccess } from '@wanx/web/util'
import { assertAvatarFile, uploadAvatarFile } from '@/lib/upload-avatar'
import { resetAuthBootstrap } from '@/init'
import { HOME_PAGE } from '@/router/use-navigation'
import { getAppService } from '@/service'
import type { AuthStore } from '@/stores/stable/auth'
import { useUserStore } from '@/stores/stable/user'
import type { AuthPageState } from '../state'
import { refreshAuthCaptcha } from './refresh-auth-captcha'

type UserStore = ReturnType<typeof useUserStore>

interface SubmitAuthFormDeps {
  state: AuthPageState
  auth: AuthStore
  user: UserStore
  route: RouteLocationNormalizedLoaded
  router: Router
}

export async function submitAuthForm(deps: SubmitAuthFormDeps): Promise<void> {
  const { state, auth, user, route, router } = deps
  const service = getAppService()

  if (!state.form.captchaKey || !state.form.captchaCode) {
    throw new ToastError('请输入验证码')
  }

  if (state.tab.value === 'register' && state.avatarFile.value) {
    assertAvatarFile(state.avatarFile.value)
  }

  state.loading.value = true
  try {
    const payload = {
      account: state.form.account.trim(),
      password: state.form.password,
      captchaKey: state.form.captchaKey,
      captchaCode: state.form.captchaCode,
    }

    const result =
      state.tab.value === 'login'
        ? await service.loginByAccount(payload)
        : await service.registerByAccount({
            ...payload,
            nickname: state.form.nickname.trim() || '新用户',
          })

    auth.loginSuccess(result.token)

    let userInfo = await service.getUserInfo()

    if (state.tab.value === 'register' && state.avatarFile.value) {
      const avatar = await uploadAvatarFile(service, state.avatarFile.value)
      userInfo = await service.updateUserInfo({
        nickname: userInfo.nickname,
        email: userInfo.email,
        phone: userInfo.phone,
        avatarResourceId: avatar.id,
      })
    }

    user.setUserInfo(userInfo)
    resetAuthBootstrap()
    showSuccess(state.tab.value === 'login' ? '登录成功' : '注册成功')

    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/'
    await router.replace(redirect || { name: HOME_PAGE })
  } finally {
    state.loading.value = false
  }
}

export async function submitAuthFormWithRecovery(deps: SubmitAuthFormDeps): Promise<void> {
  try {
    await submitAuthForm(deps)
  } catch (error) {
    handleMyError(error)
    await refreshAuthCaptcha(deps.state)
  }
}
