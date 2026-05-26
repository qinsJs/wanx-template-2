import type { RouteLocationRaw, Router } from 'vue-router'
import type { AuthStore } from '@/stores/stable/auth'
import { useUserStore } from '@/stores/stable/user'
import type { AuthPageState } from '../state'

type UserStore = ReturnType<typeof useUserStore>

export interface AuthFormDeps {
  state: AuthPageState
  auth: AuthStore
  user: UserStore
  router: Router
  getRedirectTarget: () => RouteLocationRaw
}
