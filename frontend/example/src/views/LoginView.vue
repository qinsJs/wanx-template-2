<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { TextButton } from '@wanx/web/components'
import { handleMyError, ToastError } from '@wanx/web/error'
import { showSuccess } from '@wanx/web/util'
import { getAppService, getServiceModeLabel, getServiceMode } from '@/service'
import { resetAuthBootstrap } from '@/init'
import { useAuthStore, useUserStore } from '@/stores'
import { HOME_PAGE } from '@/router/use-navigation'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const user = useUserStore()
const service = getAppService()

const modeLabel = getServiceModeLabel(getServiceMode())
const loading = ref(false)
const captchaImage = ref('')
const tab = ref<'login' | 'register'>('login')

const form = reactive({
  account: 'demo',
  password: '123456',
  nickname: '演示用户',
  captchaKey: '',
  captchaCode: '',
})

async function refreshCaptcha() {
  const captcha = await service.getCaptcha()
  console.log('captcha', captcha)
  form.captchaKey = captcha.key
  captchaImage.value = captcha.image
  form.captchaCode = ''
}

async function submit() {
  if (!form.captchaKey || !form.captchaCode) {
    throw new ToastError('请输入验证码')
  }

  loading.value = true
  try {
    const payload = {
      account: form.account.trim(),
      password: form.password,
      captchaKey: form.captchaKey,
      captchaCode: form.captchaCode,
    }

    const result =
      tab.value === 'login'
        ? await service.loginByAccount(payload)
        : await service.registerByAccount({
            ...payload,
            nickname: form.nickname.trim() || '新用户',
          })

    auth.loginSuccess(result.token)
    user.setUserInfo(await service.getUserInfo())
    resetAuthBootstrap()
    showSuccess(tab.value === 'login' ? '登录成功' : '注册成功')

    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/'
    await router.replace(redirect || { name: HOME_PAGE })
  } catch (error) {
    handleMyError(error)
    await refreshCaptcha()
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  await service.init()
  await refreshCaptcha()
})
</script>

<template>
  <div class="auth-page">
    <section class="auth-card">
      <p class="auth-card__badge">{{ modeLabel }}</p>
      <h1>Wanx Example</h1>
      <p class="auth-card__desc">用于联调 HTTP API 与本地 IndexedDB Mock。</p>

      <div class="auth-tabs">
        <button
          type="button"
          class="auth-tabs__item"
          :class="{ 'auth-tabs__item--active': tab === 'login' }"
          @click="tab = 'login'"
        >
          登录
        </button>
        <button
          type="button"
          class="auth-tabs__item"
          :class="{ 'auth-tabs__item--active': tab === 'register' }"
          @click="tab = 'register'"
        >
          注册
        </button>
      </div>

      <form class="auth-form" @submit.prevent="submit">
        <label v-if="tab === 'register'" class="auth-field">
          <span>昵称</span>
          <input v-model="form.nickname" autocomplete="nickname" />
        </label>

        <label class="auth-field">
          <span>账号</span>
          <input v-model="form.account" autocomplete="username" />
        </label>

        <label class="auth-field">
          <span>密码</span>
          <input v-model="form.password" type="password" autocomplete="current-password" />
        </label>

        <div class="auth-field">
          <span>验证码</span>
          <div class="auth-captcha">
            <input v-model="form.captchaCode" placeholder="输入验证码" />
            <button type="button" class="auth-captcha__image" @click="refreshCaptcha">
              <img v-if="captchaImage" :src="captchaImage" alt="captcha" />
            </button>
          </div>
        </div>

        <TextButton type="primary" :disabled="loading" @click="submit">
          {{ loading ? '提交中…' : tab === 'login' ? '登录' : '注册并登录' }}
        </TextButton>
      </form>
    </section>
  </div>
</template>

<style scoped>
.auth-page {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 24px;
}

.auth-card {
  width: min(100%, 420px);
  padding: 28px;
  border-radius: 20px;
  border: 1px solid var(--color-border);
  background: color-mix(in srgb, var(--color-background) 92%, white);
  box-shadow: 0 18px 48px rgba(15, 23, 42, 0.08);
}

.auth-card__badge {
  display: inline-flex;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(37, 99, 235, 0.12);
  color: #2563eb;
  font-size: 12px;
  font-weight: 600;
}

.auth-card h1 {
  margin: 12px 0 8px;
  font-size: 28px;
}

.auth-card__desc {
  margin: 0 0 20px;
  color: var(--color-text-soft);
}

.auth-tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-bottom: 20px;
}

.auth-tabs__item {
  border: 1px solid var(--color-border);
  background: transparent;
  border-radius: 999px;
  padding: 8px 0;
  cursor: pointer;
}

.auth-tabs__item--active {
  background: #2563eb;
  border-color: #2563eb;
  color: white;
}

.auth-form {
  display: grid;
  gap: 14px;
}

.auth-field {
  display: grid;
  gap: 6px;
  font-size: 14px;
}

.auth-field input {
  width: 100%;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 10px 12px;
  background: var(--color-background);
  color: var(--color-text);
}

.auth-captcha {
  display: grid;
  grid-template-columns: 1fr 120px;
  gap: 10px;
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
