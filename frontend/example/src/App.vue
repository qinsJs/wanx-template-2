<script setup lang="ts">
import { RouterView } from 'vue-router'
import { DebugPanel, isDebugFeatureOn } from '@/components/debug'
</script>

<template>
  <RouterView />
  <DebugPanel v-if="isDebugFeatureOn('floatingPanel')" />
</template>
