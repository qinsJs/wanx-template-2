import { createRouter, createWebHistory } from 'vue-router'
import { debugRoutes } from '@/components/debug'
import { AUTH_PAGE, HOME_PAGE } from './use-navigation'
import HomePage from '../pages/home/HomePage.vue'
import AuthPage from '../pages/auth/AuthPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: HOME_PAGE,
      component: HomePage,
      meta: { requiresAuth: true },
    },
    {
      path: '/login',
      name: AUTH_PAGE,
      component: AuthPage,
      meta: { guestOnly: true },
    },
    ...debugRoutes,
  ],
})

export default router
