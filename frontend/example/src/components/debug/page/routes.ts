import type { RouteRecordRaw } from 'vue-router'
import { DEBUG_PAGE_NAME } from '../lib/constants'

/** 开发环境注册的 debug 路由，用于 localStorage 开启调试 */
export const debugRoutes: RouteRecordRaw[] = import.meta.env.DEV
  ? [
    {
      path: '/wanx-debug',
      name: DEBUG_PAGE_NAME,
      component: () => import('./DebugPage.vue'),
    },
  ]
  : []

export { DEBUG_PAGE_NAME } from '../lib/constants'
