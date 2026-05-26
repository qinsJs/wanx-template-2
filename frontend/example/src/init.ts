import { useAuthStore, useUserStore } from './stores'
import { getAppService } from './service'

let authBootstrapPromise: Promise<void> | null = null

export function resetAuthBootstrap() {
  authBootstrapPromise = null
}

export function initAppService() {
  void getAppService().init()
}

export function initAppAuth() {
  if (authBootstrapPromise) {
    return authBootstrapPromise
  }

  authBootstrapPromise = (async () => {
    const auth = useAuthStore()
    const user = useUserStore()
    const service = getAppService()

    try {
      if (!auth.token) {
        auth.loadToken()
      }

      if (!auth.token) {
        return
      }

      auth.authenticating()
      await service.init()
      user.setUserInfo(await service.getUserInfo())
      auth.loginSuccess(auth.token)
    } catch {
      auth.logout()
      user.clearUserInfo()
      resetAuthBootstrap()
    }
  })()

  return authBootstrapPromise
}
