<script setup lang="ts">
import { RouterView } from 'vue-router'
import { DebugPanel, isDebugPanelEnabled } from '@/components/debug'
</script>

<template>
  <RouterView />
  <DebugPanel v-if="isDebugPanelEnabled()" />
</template>
