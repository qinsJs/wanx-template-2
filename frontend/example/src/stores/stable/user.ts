import { defineStore } from 'pinia'


interface IUserInfo {
    id: string
    account: string
    email: string
    phone: string
    nickname: string
    avatarResourceId: string 
    createdAt: string
}

export const useUserStore = defineStore('user', {
    state: () => ({
        userInfo: null as IUserInfo | null,
    }),
    getters: {

    },
    actions: {
        setUserInfo(userInfo: IUserInfo) {
            this.userInfo = userInfo;
        },
        clearUserInfo() {
            this.userInfo = null;
        },
    }
})
