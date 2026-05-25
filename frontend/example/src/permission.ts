import { initAppAuth } from './init'
import { useAuthStore } from './stores'
import router from './router'
import { AUTH_PAGE } from './router/use-navigation.ts'


const whiteList = [
    AUTH_PAGE
]

router.beforeEach(async (to, from, next) => {
    await initAppAuth()

    if (whiteList.includes(to.name as string)) {
        return next()
    }

    const auth = useAuthStore()

    if (auth.isAuthenticated) {
        next()
    } else {
        const redirect = encodeURIComponent(to.fullPath)
        next({ name: AUTH_PAGE, query: { redirect } })
    }
})
