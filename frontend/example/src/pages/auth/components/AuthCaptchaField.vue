<script setup lang="ts">
defineProps<{
  captchaCode: string
  captchaImage: string
}>()

const emit = defineEmits<{
  'update:captchaCode': [value: string]
  refresh: []
}>()
</script>

<template>
  <div class="auth-field">
    <span>验证码</span>
    <div class="auth-captcha">
      <input
        :value="captchaCode"
        placeholder="输入验证码"
        @input="emit('update:captchaCode', ($event.target as HTMLInputElement).value)"
      />
      <button type="button" class="auth-captcha__image" @click="emit('refresh')">
        <img v-if="captchaImage" :src="captchaImage" alt="captcha" />
      </button>
    </div>
  </div>
</template>

<style scoped>
.auth-field {
  display: grid;
  gap: 6px;
  font-size: 14px;
}

.auth-captcha {
  display: grid;
  grid-template-columns: 1fr 120px;
  gap: 10px;
}

.auth-captcha input {
  width: 100%;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 10px 12px;
  background: var(--color-background);
  color: var(--color-text);
}

.auth-captcha__image {
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 0;
  overflow: hidden;
  background: #f3f4f6;
  cursor: pointer;
}

.auth-captcha__image img {
  display: block;
  width: 100%;
  height: 40px;
  object-fit: cover;
}
</style>
