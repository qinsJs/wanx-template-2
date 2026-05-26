<script setup lang="ts">
import { computed } from 'vue'
import {
  DEBUG_FEATURE_FLAGS,
  isDebugAvailable,
  isDebugEnvEnabled,
  setDebugFeatureFlag,
  useDebugFeatureFlags,
} from '../../config'
import DebugJsonBlock from '../DebugJsonBlock.vue'
import { formatJson } from '../../lib/format'

const flags = useDebugFeatureFlags()

const envInfo = computed(() => ({
  envEnabled: isDebugEnvEnabled(),
  storageEnabled: flags.value.enabled,
  debugAvailable: isDebugAvailable(),
  floatingPanel: flags.value.floatingPanel,
}))

function onToggle(id: (typeof DEBUG_FEATURE_FLAGS)[number]['id'], checked: boolean) {
  setDebugFeatureFlag(id, checked)
}
</script>

<template>
  <div class="debug-switches-tab">
    <DebugJsonBlock title="当前状态" :content="formatJson(envInfo)" />

    <ul class="debug-switches-tab__list">
      <li v-for="item in DEBUG_FEATURE_FLAGS" :key="item.id" class="debug-switch-item">
        <label class="debug-switch-item__label">
          <input
            type="checkbox"
            :checked="flags[item.id]"
            @change="onToggle(item.id, ($event.target as HTMLInputElement).checked)"
          />
          <span>
            <strong>{{ item.label }}</strong>
            <small>{{ item.description }}</small>
          </span>
        </label>
      </li>
    </ul>

    <p class="debug-switches-tab__hint">
      .env 中 <code>VITE_DEBUG_PANEL=true</code> 可默认启用；关闭 .env 后仍可通过「启用调试」在
      localStorage 中打开。也可访问 <code>/debug</code> 页面进行配置。
    </p>
  </div>
</template>

<style scoped>
.debug-switches-tab {
  display: grid;
  gap: 12px;
}

.debug-switches-tab__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 10px;
}

.debug-switch-item {
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 10px 12px;
}

.debug-switch-item__label {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  cursor: pointer;
}

.debug-switch-item__label input {
  margin-top: 3px;
}

.debug-switch-item__label strong {
  display: block;
  font-size: 13px;
  margin-bottom: 4px;
}

.debug-switch-item__label small {
  display: block;
  font-size: 11px;
  opacity: 0.65;
  line-height: 1.4;
}

.debug-switches-tab__hint {
  margin: 0;
  font-size: 11px;
  opacity: 0.65;
  line-height: 1.5;
}

.debug-switches-tab__hint code {
  font-size: 10px;
}
</style>
