import { ref } from 'vue'
import { DEBUG_TABS, type DebugTabId } from '../lib/constants'
import { loadActiveTab, saveActiveTab } from '../lib/persistence'

export function useDebugTabs() {
  const activeTab = ref<DebugTabId>(loadActiveTab())

  function setActiveTab(tab: DebugTabId) {
    activeTab.value = tab
    saveActiveTab(tab)
  }

  return {
    tabs: DEBUG_TABS,
    activeTab,
    setActiveTab,
  }
}
