import type { Router } from 'vue-router'
import { handleMyError } from '@wanx/web/error'
import { resetAuthBootstrap } from '@/init'
import { AUTH_PAGE } from '@/router/use-navigation'
import { getAppService } from '@/service'
import type { AuthStore } from '@/stores/stable/auth'
import { useUserStore } from '@/stores/stable/user'
import type { HomePageState } from '../state'

type UserStore = ReturnType<typeof useUserStore>

interface LogoutCurrentUserDeps {
  state: HomePageState
  auth: AuthStore
  user: UserStore
  router: Router
}

export async function logoutCurrentUser(deps: LogoutCurrentUserDeps): Promise<void> {
  const { state, auth, user, router } = deps
  const service = getAppService()

  state.loading.value = true
  try {
    if (auth.token) {
      await service.logout({ token: auth.token })
    }
  } catch (error) {
    handleMyError(error)
  } finally {
    auth.logout()
    user.clearUserInfo()
    resetAuthBootstrap()
    state.loading.value = false
    await router.replace({ name: AUTH_PAGE })
  }
}
