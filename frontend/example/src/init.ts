import { useAuthStore, useUserStore } from "./stores"
import { getHttpService } from "./service"

/** 尽早触发 IndexedDB 预热，与首屏并行（与下方 bootstrap 共用 StaticService 内同一 Promise） */
void getHttpService().init()

/** 路由守卫复用的「登录态恢复」Promise；成功后不再重复拉 DB / getUserInfo，避免每次跳转都卡住 */
let authBootstrapPromise: Promise<void> | null = null

/** 登出或 bootstrap 失败时需清空，以便下次重新拉取 */
export function resetAuthBootstrap() {
    authBootstrapPromise = null
}

export function initAppAuth() {
    if (authBootstrapPromise) {
        return authBootstrapPromise
    }

    authBootstrapPromise = (async () => {
        const auth = useAuthStore()
        const user = useUserStore()
        const service = getHttpService()

        try {
            if (!auth.token) {
                auth.loadToken()
            }

            if (!auth.token) {
                return
            }

            auth.authenticating()

            await service.init()
            const userInfo = await service.getUserInfo()

            auth.loginSuccess(auth.token)
            user.setUserInfo(userInfo)
        } catch {
            auth.logout()
            user.clearUserInfo()
            resetAuthBootstrap()
        }
    })()

    return authBootstrapPromise
}
