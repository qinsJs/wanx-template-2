<script setup lang="ts">
import { TextButton } from '@wanx/web/components'

defineProps<{
  loading: boolean
}>()

const emit = defineEmits<{
  logout: []
}>()
</script>

<template>
  <div class="home-actions">
    <TextButton :disabled="loading" @click="emit('logout')">退出登录</TextButton>
  </div>
</template>

<style scoped>
.home-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 24px;
}
</style>
