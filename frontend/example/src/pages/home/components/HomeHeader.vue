<script setup lang="ts">
import { SwitchThemeButton } from '@wanx/web/components'
</script>

<template>
  <header class="home-header">
    <h1>当前用户</h1>
    <SwitchThemeButton />
  </header>
</template>

<style scoped>
.home-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
}

.home-header h1 {
  margin: 0;
  font-size: 32px;
}
</style>
