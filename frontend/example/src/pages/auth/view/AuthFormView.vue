<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { TextButton } from '@wanx/web/components'
import { useRedirect } from '@wanx/web/composables'
import { assertAvatarFile } from '@/lib/upload-avatar'
import { HOME_PAGE } from '@/router/use-navigation'
import { useAuthStore, useUserStore } from '@/stores'
import AuthAvatarField from '../components/AuthAvatarField.vue'
import AuthCaptchaField from '../components/AuthCaptchaField.vue'
import { useAuthPageState } from '../state'
import { refreshAuthCaptcha, setAuthAvatarFile, submitAuthFormWithRecovery } from '../use-cases'

const router = useRouter()
const { getRedirectTarget } = useRedirect({ fallback: { name: HOME_PAGE } })
const auth = useAuthStore()
const user = useUserStore()
const state = useAuthPageState()
const { loading, tab, form, captchaImage, avatarPreviewUrl } = state

const submitLabel = computed(() => {
  if (loading.value) {
    return '提交中…'
  }
  return tab.value === 'login' ? '登录' : '注册并登录'
})

function onAvatarChange(file: File) {
  assertAvatarFile(file)
  setAuthAvatarFile(state, file)
}

async function handleRefreshCaptcha() {
  await refreshAuthCaptcha(state)
}

async function handleSubmit() {
  await submitAuthFormWithRecovery({
    state,
    auth,
    user,
    router,
    getRedirectTarget,
  })
}
</script>

<template>
  <form class="auth-form" @submit.prevent="handleSubmit">
    <label v-if="tab === 'register'" class="auth-field">
      <span>昵称</span>
      <input v-model="form.nickname" autocomplete="nickname" />
    </label>

    <AuthAvatarField
      v-if="tab === 'register'"
      :preview-url="avatarPreviewUrl"
      :disabled="loading"
      @change="onAvatarChange"
    />

    <label class="auth-field">
      <span>账号</span>
      <input v-model="form.account" autocomplete="username" />
    </label>

    <label class="auth-field">
      <span>密码</span>
      <input v-model="form.password" type="password" autocomplete="current-password" />
    </label>

    <AuthCaptchaField
      :captcha-code="form.captchaCode"
      :captcha-image="captchaImage"
      @update:captcha-code="form.captchaCode = $event"
      @refresh="handleRefreshCaptcha"
    />

    <TextButton type="primary" :disabled="loading" @click="handleSubmit">
      {{ submitLabel }}
    </TextButton>
  </form>
</template>

<style scoped>
.auth-form {
  display: grid;
  gap: 14px;
}

.auth-field {
  display: grid;
  gap: 6px;
  font-size: 14px;
}

.auth-field input[type='text'],
.auth-field input[type='password'],
.auth-field input:not([type='file']) {
  width: 100%;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 10px 12px;
  background: var(--color-background);
  color: var(--color-text);
}
</style>
