<script setup lang="ts">
import DebugPanelBody from '../ui/DebugPanelBody.vue'
</script>

<template>
  <div class="debug-page">
    <header class="debug-page__header">
      <h1>Debug</h1>
      <p>调试控制台 · 可通过「开关」启用 localStorage 调试</p>
    </header>

    <section class="debug-page__panel">
      <DebugPanelBody />
    </section>
  </div>
</template>

<style scoped>
.debug-page {
  max-width: 720px;
  margin: 0 auto;
  padding: 24px 16px 48px;
  min-height: 100vh;
}

.debug-page__header {
  margin-bottom: 16px;
}

.debug-page__header h1 {
  margin: 0 0 6px;
  font-size: 28px;
}

.debug-page__header p {
  margin: 0;
  font-size: 13px;
  opacity: 0.65;
}

.debug-page__panel {
  display: flex;
  flex-direction: column;
  height: min(72vh, 640px);
  border: 1px solid var(--color-border);
  border-radius: 16px;
  background: color-mix(in srgb, var(--color-background) 96%, white);
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.08);
  overflow: hidden;
}
</style>
