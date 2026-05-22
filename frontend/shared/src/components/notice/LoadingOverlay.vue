<template>
  <Transition name="loading-fade">
    <div v-if="visible" class="loading-overlay" role="status" aria-live="polite">
      <div class="loading-overlay__backdrop"></div>
      <div class="loading-overlay__content">
        <div class="loading-overlay__spinner"></div>
        <span v-if="text" class="loading-overlay__text">{{ text }}</span>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
defineProps<{
  visible: boolean
  text?: string
}>()
</script>

<style scoped lang="less">
.loading-overlay {
  position: fixed;
  inset: 0;
  z-index: 10001;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: auto;
}

.loading-overlay__backdrop {
  position: absolute;
  inset: 0;
  background: rgba(248, 250, 252, 0.75);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}

.loading-overlay__content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 24px 32px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.9);
  box-shadow: 0 12px 40px rgba(59, 130, 246, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.8);
}

.loading-overlay__spinner {
  width: 40px;
  height: 40px;
  border: 3px solid rgba(59, 130, 246, 0.2);
  border-top-color: #2563eb;
  border-radius: 50%;
  animation: loading-spin 0.8s linear infinite;
}

.loading-overlay__text {
  font-size: 0.875rem;
  color: #1e40af;
  font-weight: 500;
}

@keyframes loading-spin {
  to {
    transform: rotate(360deg);
  }
}

.loading-fade-enter-active,
.loading-fade-leave-active {
  transition: opacity 0.2s ease;
}

.loading-fade-enter-from,
.loading-fade-leave-to {
  opacity: 0;
}
</style>
