import { createRouter, createWebHistory } from 'vue-router'
import { AUTH_PAGE, HOME_PAGE } from './use-navigation'
import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: HOME_PAGE,
      component: HomeView,
      meta: { requiresAuth: true },
    },
    {
      path: '/login',
      name: AUTH_PAGE,
      component: LoginView,
      meta: { guestOnly: true },
    },
  ],
})

export default router
