<template>
  <Transition name="message-fade-slide">
    <div
      v-show="visible"
      class="message"
      :class="`message--${type}`"
      role="alert"
      @mouseenter="onMouseEnter"
      @mouseleave="onMouseLeave"
    >
      <span class="message__icon" aria-hidden="true">
        <!-- success -->
        <svg v-if="type === 'success'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M20 6L9 17l-5-5" />
        </svg>
        <!-- error -->
        <svg v-else-if="type === 'error'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10" />
          <path d="M15 9l-6 6M9 9l6 6" />
        </svg>
        <!-- warning -->
        <svg v-else-if="type === 'warning'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 9v4M12 17h.01" />
          <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
        </svg>
        <!-- info (default) -->
        <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4M12 8h.01" />
        </svg>
      </span>
      <span class="message__text">{{ content }}</span>
      <button
        type="button"
        class="message__close"
        aria-label="关闭"
        @click="handleClose"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const props = withDefaults(
  defineProps<{
    type?: 'success' | 'error' | 'info' | 'warning'
    content: string
    duration?: number
  }>(),
  { type: 'info', duration: 5000 }
)

const emit = defineEmits<{ (e: 'close'): void }>()

const visible = ref(false)
let timer: ReturnType<typeof setTimeout> | null = null
let startTime = 0
let timerDuration = 0
let remainingMs = 0

function handleClose() {
  clearTimer()
  visible.value = false
  setTimeout(() => emit('close'), 200)
}

function clearTimer() {
  if (timer) {
    clearTimeout(timer)
    timer = null
  }
}

function startCountdown(ms: number) {
  clearTimer()
  if (ms <= 0) return
  startTime = Date.now()
  timerDuration = ms
  timer = setTimeout(handleClose, ms)
}

function onMouseEnter() {
  if (props.duration <= 0) return
  clearTimer()
  remainingMs = Math.max(0, timerDuration - (Date.now() - startTime))
}

function onMouseLeave() {
  if (props.duration <= 0 || remainingMs <= 0) return
  startCountdown(remainingMs)
}

onMounted(() => {
  visible.value = true
  if (props.duration > 0) {
    startCountdown(props.duration)
  }
})

onUnmounted(clearTimer)
</script>

<style scoped lang="less">
.message {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  min-width: 200px;
  max-width: 400px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.5);
  box-shadow: 0 8px 24px rgba(45, 140, 130, 0.18);
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(12px);
  font-size: 14px;
  line-height: 1.4;

  &__icon {
    flex-shrink: 0;
    width: 20px;
    height: 20px;
    color: inherit;

    svg {
      width: 100%;
      height: 100%;
    }
  }

  &__text {
    flex: 1;
    word-break: break-word;
  }

  &__close {
    flex-shrink: 0;
    padding: 4px;
    border: none;
    background: none;
    cursor: pointer;
    color: inherit;
    opacity: 0.6;
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover {
      opacity: 1;
    }

    svg {
      width: 16px;
      height: 16px;
    }
  }

  &--success {
    color: #0d7377;
  }

  &--error {
    color: #c62828;
  }

  &--info {
    color: #1e40af;
  }

  &--warning {
    color: #b8860b;
  }
}

.message-fade-slide-enter-active,
.message-fade-slide-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.message-fade-slide-enter-from,
.message-fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}
</style>
