import { setupDebug } from '@/components/debug'
import './assets/base.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

import { initAppAuth, initAppService } from './init'
import { initThemePro } from '@wanx/web/composables'

import './permission'

// 须在 initAppService 之前执行，以便注入 local 模式的 action log proxy
setupDebug()

initThemePro()
initAppService()

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')

initAppAuth()
