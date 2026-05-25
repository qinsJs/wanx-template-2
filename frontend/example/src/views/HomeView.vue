<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { SwitchThemeButton, TextButton } from '@wanx/web/components'
import { handleMyError } from '@wanx/web/error'
import { showSuccess } from '@wanx/web/util'
import {
  getServiceMode,
  getServiceModeLabel,
  getAppService,
  resetLocalDemoData,
} from '@/service'
import { resetAuthBootstrap } from '@/init'
import { useAuthStore, useUserStore } from '@/stores'
import { AUTH_PAGE } from '@/router/use-navigation'

const router = useRouter()
const auth = useAuthStore()
const user = useUserStore()
const service = getAppService()

const loading = ref(false)
const mode = getServiceMode()
const modeLabel = getServiceModeLabel(mode)
const isLocalMode = computed(() => mode === 'local')

async function handleLogout() {
  loading.value = true
  try {
    if (auth.token) {
      await service.logout({ token: auth.token })
    }
  } catch (error) {
    handleMyError(error)
  } finally {
    auth.logout()
    user.clearUserInfo()
    resetAuthBootstrap()
    loading.value = false
    await router.replace({ name: AUTH_PAGE })
  }
}

async function resetLocalData() {
  loading.value = true
  try {
    await resetLocalDemoData()
    auth.logout()
    user.clearUserInfo()
    resetAuthBootstrap()
    showSuccess('本地数据已清空')
    await router.replace({ name: AUTH_PAGE })
  } catch (error) {
    handleMyError(error)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="home">
    <header class="home__header">
      <div>
        <p class="home__badge">{{ modeLabel }}</p>
        <h1>当前用户</h1>
      </div>
      <SwitchThemeButton />
    </header>

    <section v-if="user.userInfo" class="profile-card">
      <dl>
        <div><dt>账号</dt><dd>{{ user.userInfo.account }}</dd></div>
        <div><dt>昵称</dt><dd>{{ user.userInfo.nickname }}</dd></div>
        <div><dt>邮箱</dt><dd>{{ user.userInfo.email || '—' }}</dd></div>
        <div><dt>手机</dt><dd>{{ user.userInfo.phone || '—' }}</dd></div>
        <div><dt>用户 ID</dt><dd>{{ user.userInfo.id }}</dd></div>
        <div><dt>创建时间</dt><dd>{{ user.userInfo.createdAt }}</dd></div>
      </dl>
    </section>

    <div class="home__actions">
      <TextButton :disabled="loading" @click="handleLogout">退出登录</TextButton>
      <TextButton
        v-if="isLocalMode"
        :disabled="loading"
        @click="resetLocalData"
      >
        清空本地数据
      </TextButton>
    </div>
  </div>
</template>

<style scoped>
.home {
  max-width: 720px;
  margin: 0 auto;
  padding: 32px 20px 48px;
}

.home__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
}

.home__badge {
  display: inline-flex;
  margin: 0 0 8px;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(13, 115, 119, 0.12);
  color: #0d7377;
  font-size: 12px;
  font-weight: 600;
}

.home h1 {
  margin: 0;
  font-size: 32px;
}

.profile-card {
  border: 1px solid var(--color-border);
  border-radius: 18px;
  padding: 20px 22px;
  background: color-mix(in srgb, var(--color-background) 94%, white);
}

.profile-card dl {
  margin: 0;
  display: grid;
  gap: 14px;
}

.profile-card dt {
  font-size: 12px;
  color: var(--color-text-soft);
  margin-bottom: 4px;
}

.profile-card dd {
  margin: 0;
  font-size: 16px;
}

.home__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 24px;
}
</style>
