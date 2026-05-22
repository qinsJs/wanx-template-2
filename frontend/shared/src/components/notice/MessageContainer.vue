<template>
  <div class="message-container" role="region" aria-label="消息提示">
    <Message
      v-for="item in list"
      :key="item.id"
      :type="item.type"
      :content="item.content"
      :duration="item.duration"
      @close="$emit('remove', item.id)"
    />
  </div>
</template>

<script setup lang="ts">
import Message from './Message.vue'

export interface MessageItem {
  id: number
  type: 'success' | 'error' | 'info' | 'warning'
  content: string
  duration: number
}

defineProps<{
  list: MessageItem[]
}>()

defineEmits<{ (e: 'remove', id: number): void }>()
</script>

<style scoped lang="less">
.message-container {
  position: fixed;
  top: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10000;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  pointer-events: none;
}

.message-container > :deep(.message) {
  pointer-events: auto;
}
</style>
