import { initAppAuth } from './init'
import { useAuthStore } from './stores'
import router from './router'
import { AUTH_PAGE } from './router/use-navigation'

router.beforeEach(async (to, _from, next) => {
  await initAppAuth()

  if (to.meta.guestOnly && useAuthStore().isAuthenticated) {
    return next({ path: '/' })
  }

  if (to.meta.requiresAuth && !useAuthStore().isAuthenticated) {
    return next({ name: AUTH_PAGE, query: { redirect: to.fullPath } })
  }

  next()
})
