<script setup lang="ts">
import type { AuthTab } from '../state'

defineProps<{
  activeTab: AuthTab
}>()

const emit = defineEmits<{
  change: [tab: AuthTab]
}>()
</script>

<template>
  <div class="auth-tabs">
    <button
      type="button"
      class="auth-tabs__item"
      :class="{ 'auth-tabs__item--active': activeTab === 'login' }"
      @click="emit('change', 'login')"
    >
      登录
    </button>
    <button
      type="button"
      class="auth-tabs__item"
      :class="{ 'auth-tabs__item--active': activeTab === 'register' }"
      @click="emit('change', 'register')"
    >
      注册
    </button>
  </div>
</template>

<style scoped>
.auth-tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-bottom: 20px;
}

.auth-tabs__item {
  border: 1px solid var(--color-border);
  background: transparent;
  border-radius: 999px;
  padding: 8px 0;
  cursor: pointer;
}

.auth-tabs__item--active {
  background: #2563eb;
  border-color: #2563eb;
  color: white;
}
</style>
