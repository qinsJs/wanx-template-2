<script setup lang="ts">
import type { DebugTabId } from '../lib/constants'

defineProps<{
  tabs: ReadonlyArray<{ id: DebugTabId; label: string }>
  activeTab: DebugTabId
  actionLogCount: number
}>()

const emit = defineEmits<{
  change: [tab: DebugTabId]
}>()

function getTabLabel(tab: { id: DebugTabId; label: string }, actionLogCount: number) {
  if (tab.id === 'actions' && actionLogCount > 0) {
    return `${tab.label} (${actionLogCount})`
  }
  return tab.label
}
</script>

<template>
  <div class="debug-tab-bar" role="tablist" aria-label="调试面板标签页">
    <button
      v-for="tab in tabs"
      :key="tab.id"
      type="button"
      role="tab"
      class="debug-tab-bar__item"
      :class="{ 'debug-tab-bar__item--active': activeTab === tab.id }"
      :aria-selected="activeTab === tab.id"
      @click="emit('change', tab.id)"
    >
      {{ getTabLabel(tab, actionLogCount) }}
    </button>
  </div>
</template>

<style scoped>
.debug-tab-bar {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  padding: 0 14px 12px;
  border-bottom: 1px solid var(--color-border);
  flex-shrink: 0;
}

.debug-tab-bar__item {
  border: 1px solid var(--color-border);
  background: transparent;
  border-radius: 999px;
  padding: 7px 10px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  color: inherit;
  transition:
    background 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease;
}

.debug-tab-bar__item:hover {
  border-color: rgba(37, 99, 235, 0.35);
}

.debug-tab-bar__item--active {
  background: #2563eb;
  border-color: #2563eb;
  color: white;
}
</style>
