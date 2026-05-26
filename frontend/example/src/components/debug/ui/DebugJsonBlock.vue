<script setup lang="ts">
defineProps<{
  title: string
  content: string
}>()
</script>

<template>
  <section class="debug-json-block">
    <h3>{{ title }}</h3>
    <pre>{{ content }}</pre>
  </section>
</template>

<style scoped>
.debug-json-block h3 {
  margin: 0 0 8px;
  font-size: 13px;
  font-weight: 600;
}

.debug-json-block pre {
  margin: 0;
  padding: 10px 12px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--color-background) 88%, black);
  border: 1px solid var(--color-border);
  font-size: 11px;
  line-height: 1.5;
  white-space: pre-wrap;
  word-break: break-all;
  max-height: 160px;
  overflow: auto;
}
</style>
