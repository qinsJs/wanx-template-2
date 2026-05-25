import { defineStore } from 'pinia'
import type { IUserResult } from 'contracts'

export const useUserStore = defineStore('user', {
  state: () => ({
    userInfo: null as IUserResult | null,
  }),
  actions: {
    setUserInfo(userInfo: IUserResult) {
      this.userInfo = userInfo
    },
    clearUserInfo() {
      this.userInfo = null
    },
  },
})
