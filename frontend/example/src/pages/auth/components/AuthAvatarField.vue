<script setup lang="ts">
defineProps<{
  previewUrl: string
  disabled: boolean
}>()

const emit = defineEmits<{
  change: [file: File]
}>()

function onAvatarChange(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (file) {
    emit('change', file)
  }
}
</script>

<template>
  <label class="auth-field auth-field--avatar">
    <span>头像（可选）</span>
    <div class="auth-avatar">
      <div class="auth-avatar__preview">
        <img v-if="previewUrl" :src="previewUrl" alt="avatar preview" />
        <span v-else>未选择</span>
      </div>
      <input type="file" accept="image/*" :disabled="disabled" @change="onAvatarChange" />
    </div>
  </label>
</template>

<style scoped>
.auth-field {
  display: grid;
  gap: 6px;
  font-size: 14px;
}

.auth-field--avatar input[type='file'] {
  font-size: 13px;
}

.auth-avatar {
  display: grid;
  gap: 10px;
}

.auth-avatar__preview {
  width: 88px;
  height: 88px;
  border-radius: 999px;
  overflow: hidden;
  display: grid;
  place-items: center;
  border: 1px dashed var(--color-border);
  background: color-mix(in srgb, var(--color-background) 90%, white);
  color: var(--color-text-soft);
  font-size: 12px;
}

.auth-avatar__preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
