<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { TextButton } from '@wanx/web/components'
import { handleMyError } from '@wanx/web/error'
import { showSuccess } from '@wanx/web/util'
import { resetAuthBootstrap } from '@/init'
import { AUTH_PAGE } from '@/router/use-navigation'
import { getServiceMode } from '@/service'
import { useAuthStore, useUserStore } from '@/stores'
import { isDebugPanelEnabled } from '../config'
import { useDebugTabs } from '../composables/use-debug-tabs'
import { useDraggableFloat } from '../composables/use-draggable-float'
import { clearActionLogs, useActionLogs } from '../service/action-log'
import { resetLocalDemoData } from '../service/reset-local-data'
import DebugTabBar from './DebugTabBar.vue'
import ActionLogTab from './tabs/ActionLogTab.vue'
import OverviewTab from './tabs/OverviewTab.vue'

const enabled = isDebugPanelEnabled()

const router = useRouter()
const auth = useAuthStore()
const user = useUserStore()
const actionLogs = useActionLogs()

const open = ref(false)
const loading = ref(false)

const { tabs, activeTab, setActiveTab } = useDebugTabs()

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

const isLocalMode = computed(() => getServiceMode() === 'local')

const floatStyle = computed(() => ({
  left: `${position.value.x}px`,
  top: `${position.value.y}px`,
}))

const triggerFaded = computed(() => !dragging.value && !hovered.value && !open.value)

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

        <DebugTabBar
          :tabs="tabs"
          :active-tab="activeTab"
          :action-log-count="actionLogs.length"
          @change="setActiveTab"
        />

        <div
          class="debug-panel__body"
          :class="{ 'debug-panel__body--actions': activeTab === 'actions' }"
        >
          <OverviewTab v-if="activeTab === 'overview'" />
          <ActionLogTab v-else-if="activeTab === 'actions'" />
        </div>

        <footer v-if="isLocalMode && activeTab === 'actions'" class="debug-panel__footer">
          <TextButton :disabled="loading" @click="handleResetLocalData"> 清空本地数据 </TextButton>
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
  height: min(72vh, 640px);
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
  padding: 16px 18px 12px;
  flex-shrink: 0;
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
  min-height: 0;
  overflow: auto;
  padding: 12px 14px 14px;
}

.debug-panel__body--actions {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.debug-panel__footer {
  padding: 12px 14px;
  border-top: 1px solid var(--color-border);
  flex-shrink: 0;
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
