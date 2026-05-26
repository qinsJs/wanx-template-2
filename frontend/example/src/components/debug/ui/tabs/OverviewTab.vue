<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { getApiBaseUrl, getServiceMode, getServiceModeLabel } from '@/service'
import { useAuthStore, useUserStore } from '@/stores'
import { isDebugAvailable, isDebugFeatureOn } from '../../config'
import { formatJson } from '../../lib/format'
import DebugJsonBlock from '../DebugJsonBlock.vue'

const route = useRoute()
const auth = useAuthStore()
const user = useUserStore()

const modeLabel = getServiceModeLabel(getServiceMode())

const envInfo = computed(() => ({
  mode: modeLabel,
  apiBaseUrl: getApiBaseUrl(),
  debugAvailable: isDebugAvailable(),
  floatingPanel: isDebugFeatureOn('floatingPanel'),
  viteProxy: '/api → http://localhost:52611',
}))

const authInfo = computed(() => ({
  status: auth.status,
  isAuthenticated: auth.isAuthenticated,
  token: auth.token ? `${auth.token.slice(0, 16)}…` : '—',
  storageKey: 'WANX-EXAMPLE-TOKEN',
}))

const routeInfo = computed(() => ({
  path: route.fullPath,
  name: String(route.name ?? '—'),
  query: route.query,
  meta: route.meta,
}))

const userInfoText = computed(() =>
  user.userInfo ? formatJson(user.userInfo) : '未登录',
)
</script>

<template>
  <div class="debug-overview-tab">
    <DebugJsonBlock title="环境" :content="formatJson(envInfo)" />
    <DebugJsonBlock title="认证" :content="formatJson(authInfo)" />
    <DebugJsonBlock title="路由" :content="formatJson(routeInfo)" />
    <DebugJsonBlock title="用户信息" :content="userInfoText" />
  </div>
</template>

<style scoped>
.debug-overview-tab {
  display: grid;
  gap: 12px;
}
</style>
