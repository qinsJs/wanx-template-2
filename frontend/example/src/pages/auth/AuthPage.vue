<script setup lang="ts">
import { onBeforeUnmount, onMounted, watch } from 'vue'
import { createAuthPageState, provideAuthPageState } from './state'
import { clearAuthAvatarPreview, initAuthPage } from './use-cases'
import AuthFormView from './view/AuthFormView.vue'
import AuthTabsView from './view/AuthTabsView.vue'

const state = createAuthPageState()
provideAuthPageState(state)

watch(state.tab, (value) => {
  if (value === 'login') {
    clearAuthAvatarPreview(state)
  }
})

onMounted(() => {
  void initAuthPage(state)
})

onBeforeUnmount(() => {
  clearAuthAvatarPreview(state)
})
</script>

<template>
  <div class="auth-page">
    <section class="auth-card">
      <h1>Wanx Example</h1>
      <AuthTabsView />
      <AuthFormView />
    </section>
  </div>
</template>

<style scoped>
.auth-page {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 24px;
}

.auth-card {
  width: min(100%, 420px);
  padding: 28px;
  border-radius: 20px;
  border: 1px solid var(--color-border);
  background: color-mix(in srgb, var(--color-background) 92%, white);
  box-shadow: 0 18px 48px rgba(15, 23, 42, 0.08);
}

.auth-card h1 {
  margin: 0 0 20px;
  font-size: 28px;
}
</style>
