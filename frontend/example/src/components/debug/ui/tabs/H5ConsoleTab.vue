<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { formatTime } from '../../lib/format'
import {
  clearH5ConsoleLogs,
  clearH5NetworkLogs,
  installH5Console,
  uninstallH5Console,
  useH5ConsoleLogs,
  useH5NetworkLogs,
} from '../../lib/h5-console'

const activePane = ref<'log' | 'network'>('log')

const logs = useH5ConsoleLogs()
const networks = useH5NetworkLogs()

onMounted(() => installH5Console())
onUnmounted(() => uninstallH5Console())
</script>

<template>
  <div class="h5-console-tab">
    <header class="h5-console-tab__toolbar">
      <div class="h5-console-tab__panes">
        <button
          type="button"
          class="h5-console-tab__pane"
          :class="{ 'h5-console-tab__pane--active': activePane === 'log' }"
          @click="activePane = 'log'"
        >
          Console ({{ logs.length }})
        </button>
        <button
          type="button"
          class="h5-console-tab__pane"
          :class="{ 'h5-console-tab__pane--active': activePane === 'network' }"
          @click="activePane = 'network'"
        >
          Network ({{ networks.length }})
        </button>
      </div>
      <button
        type="button"
        class="h5-console-tab__clear"
        @click="activePane === 'log' ? clearH5ConsoleLogs() : clearH5NetworkLogs()"
      >
        清空
      </button>
    </header>

    <div v-if="activePane === 'log'" class="h5-console-tab__list">
      <article
        v-for="entry in logs"
        :key="entry.id"
        class="h5-console-tab__item"
        :class="`h5-console-tab__item--${entry.level}`"
      >
        <span class="h5-console-tab__time">{{ formatTime(entry.timestamp) }}</span>
        <span class="h5-console-tab__level">{{ entry.level }}</span>
        <pre>{{ entry.message }}</pre>
      </article>
      <p v-if="!logs.length" class="h5-console-tab__empty">暂无 console 输出</p>
    </div>

    <div v-else class="h5-console-tab__list">
      <article v-for="entry in networks" :key="entry.id" class="h5-console-tab__network">
        <header>
          <span class="h5-console-tab__time">{{ formatTime(entry.timestamp) }}</span>
          <span class="h5-console-tab__method">{{ entry.method }}</span>
          <span class="h5-console-tab__status">{{ entry.status }}</span>
          <span v-if="entry.durationMs !== null" class="h5-console-tab__duration">
            {{ entry.durationMs }}ms
          </span>
        </header>
        <p class="h5-console-tab__url">{{ entry.url }}</p>
        <p v-if="entry.error" class="h5-console-tab__error">{{ entry.error }}</p>
      </article>
      <p v-if="!networks.length" class="h5-console-tab__empty">暂无网络请求</p>
    </div>
  </div>
</template>

<style scoped>
.h5-console-tab {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  gap: 8px;
}

.h5-console-tab__toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-shrink: 0;
}

.h5-console-tab__panes {
  display: flex;
  gap: 6px;
}

.h5-console-tab__pane,
.h5-console-tab__clear {
  border: 1px solid var(--color-border);
  background: transparent;
  border-radius: 999px;
  padding: 4px 10px;
  font-size: 11px;
  cursor: pointer;
  color: inherit;
}

.h5-console-tab__pane--active {
  background: #2563eb;
  border-color: #2563eb;
  color: white;
}

.h5-console-tab__list {
  flex: 1;
  min-height: 0;
  overflow: auto;
  display: grid;
  gap: 8px;
  align-content: start;
}

.h5-console-tab__item,
.h5-console-tab__network {
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 8px 10px;
  font-size: 11px;
}

.h5-console-tab__network header {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
  margin-bottom: 4px;
}

.h5-console-tab__item pre {
  margin: 0;
  white-space: pre-wrap;
  word-break: break-all;
  font-size: 11px;
}

.h5-console-tab__time {
  opacity: 0.65;
}

.h5-console-tab__level {
  text-transform: uppercase;
  font-weight: 700;
}

.h5-console-tab__item--warn .h5-console-tab__level {
  color: #d97706;
}

.h5-console-tab__item--error .h5-console-tab__level {
  color: #dc2626;
}

.h5-console-tab__method {
  font-weight: 700;
}

.h5-console-tab__url {
  margin: 0;
  word-break: break-all;
}

.h5-console-tab__error {
  margin: 4px 0 0;
  color: #dc2626;
}

.h5-console-tab__empty {
  margin: 0;
  opacity: 0.65;
  font-size: 12px;
}
</style>
