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
import { isDebugAvailable } from '../config'
import { useDebugTabs } from '../composables/use-debug-tabs'
import { clearActionLogs, useActionLogs } from '../service/action-log'
import { resetLocalDemoData } from '../service/reset-local-data'
import DebugTabBar from './DebugTabBar.vue'
import ActionLogTab from './tabs/ActionLogTab.vue'
import H5ConsoleTab from './tabs/H5ConsoleTab.vue'
import OverviewTab from './tabs/OverviewTab.vue'
import SwitchesTab from './tabs/SwitchesTab.vue'

const router = useRouter()
const auth = useAuthStore()
const user = useUserStore()
const actionLogs = useActionLogs()

const loading = ref(false)

const { tabs, activeTab, setActiveTab } = useDebugTabs()

const isLocalMode = computed(() => getServiceMode() === 'local')
const debugReady = computed(() => isDebugAvailable())

async function handleResetLocalData() {
  loading.value = true
  try {
    await resetLocalDemoData()
    auth.logout()
    user.clearUserInfo()
    resetAuthBootstrap()
    clearActionLogs()
    showSuccess('本地数据已清空')
    await router.replace({ name: AUTH_PAGE })
  } catch (error) {
    handleMyError(error)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="debug-panel-body">
    <DebugTabBar
      :tabs="tabs"
      :active-tab="activeTab"
      :action-log-count="actionLogs.length"
      @change="setActiveTab"
    />

    <div
      class="debug-panel-body__content"
      :class="{
        'debug-panel-body__content--fill': activeTab === 'actions' || activeTab === 'console',
      }"
    >
      <SwitchesTab v-if="activeTab === 'switches'" />
      <template v-else-if="debugReady">
        <OverviewTab v-if="activeTab === 'overview'" />
        <ActionLogTab v-else-if="activeTab === 'actions'" />
        <H5ConsoleTab v-else-if="activeTab === 'console'" />
      </template>
      <p v-else class="debug-panel-body__locked">
        请先在「开关」中启用调试，或通过 .env 设置 <code>VITE_DEBUG_PANEL=true</code>
      </p>
    </div>

    <footer
      v-if="debugReady && isLocalMode && activeTab === 'overview'"
      class="debug-panel-body__footer"
    >
      <TextButton :disabled="loading" @click="handleResetLocalData">清空本地数据</TextButton>
    </footer>
  </div>
</template>

<style scoped>
.debug-panel-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
}

.debug-panel-body__content {
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding: 12px 14px 14px;
}

.debug-panel-body__content--fill {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  padding-bottom: 12px;
}

.debug-panel-body__locked {
  margin: 0;
  font-size: 12px;
  opacity: 0.7;
  line-height: 1.6;
}

.debug-panel-body__locked code {
  font-size: 11px;
}

.debug-panel-body__footer {
  padding: 12px 14px;
  border-top: 1px solid var(--color-border);
  flex-shrink: 0;
}
</style>
