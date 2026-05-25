import './assets/base.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

import { initAppAuth } from './init'
import { initThemePro } from '@wanx/web/composables'

import './permission'

initThemePro()

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')

initAppAuth()
