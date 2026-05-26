<script setup lang="ts">
import { ref } from 'vue'
import { clearActionLogs, useActionLogs, type ActionLogEntry } from '../../service/action-log'
import { formatPayload, formatTime } from '../../lib/format'

const actionLogs = useActionLogs()
const expandedIds = ref<Set<number>>(new Set())

function isExpanded(entry: ActionLogEntry): boolean {
  return expandedIds.value.has(entry.id)
}

function toggleExpanded(entry: ActionLogEntry) {
  const next = new Set(expandedIds.value)
  if (next.has(entry.id)) {
    next.delete(entry.id)
  } else {
    next.add(entry.id)
  }
  expandedIds.value = next
}

function collapseAll() {
  expandedIds.value = new Set()
}
</script>

<template>
  <div class="debug-action-log-tab">
    <div class="debug-action-log-tab__toolbar">
      <p>共 {{ actionLogs.length }} 条 · 点击条目展开详情</p>
      <div class="debug-action-log-tab__actions">
        <button
          v-if="expandedIds.size"
          type="button"
          class="debug-action-log-tab__link"
          @click="collapseAll"
        >
          全部收起
        </button>
        <button type="button" class="debug-action-log-tab__link" @click="clearActionLogs">
          清空
        </button>
      </div>
    </div>

    <div v-if="actionLogs.length" class="debug-log-list">
      <article
        v-for="entry in actionLogs"
        :key="entry.id"
        class="debug-log-item"
        :class="[
          `debug-log-item--${entry.type}`,
          { 'debug-log-item--expanded': isExpanded(entry) },
        ]"
      >
        <button
          type="button"
          class="debug-log-item__header"
          :aria-expanded="isExpanded(entry)"
          @click="toggleExpanded(entry)"
        >
          <span class="debug-log-item__time">{{ formatTime(entry.timestamp) }}</span>
          <span class="debug-log-item__type">{{ entry.type }}</span>
          <span class="debug-log-item__action">{{ entry.action }}</span>
          <span class="debug-log-item__toggle">{{ isExpanded(entry) ? '收起' : '展开' }}</span>
        </button>
        <pre v-if="isExpanded(entry)" class="debug-log-item__payload">{{
          formatPayload(entry.payload)
        }}</pre>
      </article>
    </div>

    <p v-else class="debug-action-log-tab__empty">暂无调用记录</p>
  </div>
</template>

<style scoped>
.debug-action-log-tab {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  gap: 10px;
}

.debug-action-log-tab__toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-shrink: 0;
}

.debug-action-log-tab__toolbar p {
  margin: 0;
  font-size: 12px;
  opacity: 0.65;
}

.debug-action-log-tab__actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.debug-action-log-tab__link {
  border: none;
  background: transparent;
  color: #2563eb;
  font-size: 12px;
  cursor: pointer;
  padding: 0;
  white-space: nowrap;
}

.debug-log-list {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.debug-log-item {
  flex-shrink: 0;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  overflow: hidden;
  background: color-mix(in srgb, var(--color-background) 96%, white);
}

.debug-log-item__header {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
  width: 100%;
  padding: 6px 10px;
  border: none;
  font-size: 11px;
  text-align: left;
  cursor: pointer;
  color: inherit;
  background: color-mix(in srgb, var(--color-background) 90%, black);
}

.debug-log-item__header:hover {
  filter: brightness(0.98);
}

.debug-log-item__payload {
  margin: 0;
  padding: 8px 10px;
  max-height: 240px;
  overflow: auto;
  font-size: 11px;
  line-height: 1.5;
  white-space: pre-wrap;
  word-break: break-all;
  background: transparent;
  border-top: 1px solid var(--color-border);
}

.debug-log-item--call .debug-log-item__header {
  border-left: 3px solid #2563eb;
}

.debug-log-item--return .debug-log-item__header {
  border-left: 3px solid #16a34a;
}

.debug-log-item--error .debug-log-item__header {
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
  flex: 1;
  min-width: 0;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.debug-log-item__toggle {
  margin-left: auto;
  font-size: 10px;
  opacity: 0.6;
}

.debug-action-log-tab__empty {
  margin: 0;
  font-size: 12px;
  opacity: 0.65;
}
</style>
