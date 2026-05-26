<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { TextButton } from '@wanx/web/components'
import { handleMyError } from '@wanx/web/error'
import { showSuccess } from '@wanx/web/util'
import { resetAuthBootstrap } from '@/init'
import { AUTH_PAGE } from '@/router/use-navigation'
import { getApiBaseUrl, getServiceMode, getServiceModeLabel } from '@/service'
import { useAuthStore, useUserStore } from '@/stores'
import { clearActionLogs, useActionLogs } from './action-log'
import { isDebugPanelEnabled } from './config'
import { resetLocalDemoData } from './reset-local-data'
import { useDraggableFloat } from './use-draggable-float'

const enabled = isDebugPanelEnabled()

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const user = useUserStore()
const actionLogs = useActionLogs()

const open = ref(false)
const loading = ref(false)

const {
  position,
  dragging,
  hovered,
  panelPlacement,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  onPointerEnter,
  onPointerLeave,
} = useDraggableFloat({
  onClick: () => {
    open.value = !open.value
  },
})

const mode = getServiceMode()
const modeLabel = getServiceModeLabel(mode)
const isLocalMode = computed(() => mode === 'local')

const floatStyle = computed(() => ({
  left: `${position.value.x}px`,
  top: `${position.value.y}px`,
}))

const triggerFaded = computed(() => !dragging.value && !hovered.value && !open.value)

const envInfo = computed(() => ({
  mode: modeLabel,
  apiBaseUrl: getApiBaseUrl(),
  debugPanel: enabled,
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

function formatTime(timestamp: number): string {
  return new Date(timestamp).toLocaleTimeString('zh-CN', { hour12: false })
}

function formatPayload(payload: unknown): string {
  if (payload instanceof Error) {
    return payload.message
  }

  try {
    return JSON.stringify(payload, null, 2)
  } catch {
    return String(payload)
  }
}

async function handleResetLocalData() {
  loading.value = true
  try {
    await resetLocalDemoData()
    auth.logout()
    user.clearUserInfo()
    resetAuthBootstrap()
    clearActionLogs()
    showSuccess('本地数据已清空')
    open.value = false
    await router.replace({ name: AUTH_PAGE })
  } catch (error) {
    handleMyError(error)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div v-if="enabled" class="debug-float" :style="floatStyle">
    <button
      type="button"
      class="debug-float__trigger"
      :class="{
        'debug-float__trigger--active': open,
        'debug-float__trigger--dragging': dragging,
        'debug-float__trigger--faded': triggerFaded,
      }"
      aria-label="打开调试面板"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerCancel"
      @pointerenter="onPointerEnter"
      @pointerleave="onPointerLeave"
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path
          fill="currentColor"
          d="M11 7h2v2h-2V7zm0 4h2v6h-2v-6zm1-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"
        />
      </svg>
    </button>

    <Transition name="debug-panel">
      <aside
        v-if="open"
        class="debug-panel"
        :class="{
          'debug-panel--up': panelPlacement.openUp,
          'debug-panel--down': !panelPlacement.openUp,
          'debug-panel--align-right': panelPlacement.alignRight,
          'debug-panel--align-left': !panelPlacement.alignRight,
        }"
      >
        <header class="debug-panel__header">
          <div>
            <h2>调试面板</h2>
            <p>联调 HTTP API 与本地 IndexedDB Mock</p>
          </div>
          <button type="button" class="debug-panel__close" @click="open = false">×</button>
        </header>

        <div class="debug-panel__body">
          <section class="debug-section">
            <h3>环境</h3>
            <pre>{{ JSON.stringify(envInfo, null, 2) }}</pre>
          </section>

          <section class="debug-section">
            <h3>认证</h3>
            <pre>{{ JSON.stringify(authInfo, null, 2) }}</pre>
          </section>

          <section class="debug-section">
            <h3>路由</h3>
            <pre>{{ JSON.stringify(routeInfo, null, 2) }}</pre>
          </section>

          <section class="debug-section">
            <h3>用户信息</h3>
            <pre>{{ user.userInfo ? JSON.stringify(user.userInfo, null, 2) : '未登录' }}</pre>
          </section>

          <section class="debug-section">
            <div class="debug-section__toolbar">
              <h3>Action Log ({{ actionLogs.length }})</h3>
              <button type="button" class="debug-link" @click="clearActionLogs">清空</button>
            </div>
            <div v-if="actionLogs.length" class="debug-log-list">
              <article
                v-for="entry in actionLogs"
                :key="entry.id"
                class="debug-log-item"
                :class="`debug-log-item--${entry.type}`"
              >
                <header>
                  <span class="debug-log-item__time">{{ formatTime(entry.timestamp) }}</span>
                  <span class="debug-log-item__type">{{ entry.type }}</span>
                  <span class="debug-log-item__action">{{ entry.action }}</span>
                </header>
                <pre>{{ formatPayload(entry.payload) }}</pre>
              </article>
            </div>
            <p v-else class="debug-empty">local 模式下 service 调用会记录在此</p>
          </section>
        </div>

        <footer v-if="isLocalMode" class="debug-panel__footer">
          <TextButton :disabled="loading" @click="handleResetLocalData">
            清空本地数据
          </TextButton>
        </footer>
      </aside>
    </Transition>
  </div>
</template>

<style scoped>
.debug-float {
  position: fixed;
  z-index: 9999;
}

.debug-float__trigger {
  width: 48px;
  height: 48px;
  border: none;
  border-radius: 999px;
  display: grid;
  place-items: center;
  cursor: grab;
  touch-action: none;
  user-select: none;
  color: white;
  background: #2563eb;
  box-shadow: 0 8px 24px rgba(37, 99, 235, 0.35);
  opacity: 1;
  transition:
    opacity 0.2s ease,
    transform 0.15s ease,
    background 0.15s ease,
    box-shadow 0.2s ease;
}

.debug-float__trigger--faded {
  opacity: 0.42;
}

.debug-float__trigger:hover,
.debug-float__trigger--active,
.debug-float__trigger--dragging {
  opacity: 1;
}

.debug-float__trigger:hover {
  transform: scale(1.05);
  background: #1d4ed8;
}

.debug-float__trigger--dragging {
  cursor: grabbing;
  transform: scale(1.02);
}

.debug-float__trigger--active {
  background: #0d7377;
  box-shadow: 0 8px 24px rgba(13, 115, 119, 0.35);
}

.debug-panel {
  position: absolute;
  width: min(420px, calc(100vw - 40px));
  max-height: min(72vh, 640px);
  display: flex;
  flex-direction: column;
  border: 1px solid var(--color-border);
  border-radius: 16px;
  background: color-mix(in srgb, var(--color-background) 96%, white);
  box-shadow: 0 20px 48px rgba(15, 23, 42, 0.18);
  overflow: hidden;
}

.debug-panel--up {
  bottom: calc(100% + 12px);
}

.debug-panel--down {
  top: calc(100% + 12px);
}

.debug-panel--align-right {
  right: 0;
}

.debug-panel--align-left {
  left: 0;
}

.debug-panel__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 18px;
  border-bottom: 1px solid var(--color-border);
}

.debug-panel__header h2 {
  margin: 0;
  font-size: 16px;
}

.debug-panel__header p {
  margin: 4px 0 0;
  font-size: 12px;
  opacity: 0.7;
}

.debug-panel__close {
  border: none;
  background: transparent;
  font-size: 24px;
  line-height: 1;
  cursor: pointer;
  color: inherit;
  opacity: 0.6;
}

.debug-panel__close:hover {
  opacity: 1;
}

.debug-panel__body {
  flex: 1;
  overflow: auto;
  padding: 12px 14px;
  display: grid;
  gap: 12px;
}

.debug-section h3 {
  margin: 0 0 8px;
  font-size: 13px;
  font-weight: 600;
}

.debug-section pre {
  margin: 0;
  padding: 10px 12px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--color-background) 88%, black);
  border: 1px solid var(--color-border);
  font-size: 11px;
  line-height: 1.5;
  white-space: pre-wrap;
  word-break: break-all;
  max-height: 160px;
  overflow: auto;
}

.debug-section__toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}

.debug-section__toolbar h3 {
  margin: 0;
}

.debug-link {
  border: none;
  background: transparent;
  color: #2563eb;
  font-size: 12px;
  cursor: pointer;
  padding: 0;
}

.debug-log-list {
  display: grid;
  gap: 8px;
  max-height: 220px;
  overflow: auto;
}

.debug-log-item {
  border: 1px solid var(--color-border);
  border-radius: 10px;
  overflow: hidden;
}

.debug-log-item header {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
  padding: 6px 10px;
  font-size: 11px;
  background: color-mix(in srgb, var(--color-background) 90%, black);
}

.debug-log-item pre {
  margin: 0;
  padding: 8px 10px;
  border: none;
  border-radius: 0;
  max-height: 100px;
  background: transparent;
}

.debug-log-item--call header {
  border-left: 3px solid #2563eb;
}

.debug-log-item--return header {
  border-left: 3px solid #16a34a;
}

.debug-log-item--error header {
  border-left: 3px solid #dc2626;
}

.debug-log-item__time {
  opacity: 0.65;
}

.debug-log-item__type {
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(37, 99, 235, 0.12);
  color: #2563eb;
  text-transform: uppercase;
  font-weight: 600;
}

.debug-log-item--return .debug-log-item__type {
  background: rgba(22, 163, 74, 0.12);
  color: #16a34a;
}

.debug-log-item--error .debug-log-item__type {
  background: rgba(220, 38, 38, 0.12);
  color: #dc2626;
}

.debug-log-item__action {
  font-weight: 600;
}

.debug-empty {
  margin: 0;
  font-size: 12px;
  opacity: 0.65;
}

.debug-panel__footer {
  padding: 12px 14px;
  border-top: 1px solid var(--color-border);
}

.debug-panel-enter-active,
.debug-panel-leave-active {
  transition:
    opacity 0.18s ease,
    transform 0.18s ease;
}

.debug-panel-enter-from,
.debug-panel-leave-to {
  opacity: 0;
  transform: translateY(8px) scale(0.98);
}
</style>
