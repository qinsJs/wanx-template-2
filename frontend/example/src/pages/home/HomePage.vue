<script setup lang="ts">
import { onBeforeUnmount, watch } from 'vue'
import { handleMyError } from '@wanx/web/error'
import { useUserStore } from '@/stores'
import HomeHeader from './components/HomeHeader.vue'
import { createHomePageState, provideHomePageState } from './state'
import { loadUserAvatarUrl, revokeHomeAvatarUrl } from './use-cases'
import HomeActionsView from './view/HomeActionsView.vue'
import ProfileView from './view/ProfileView.vue'

const state = createHomePageState()
provideHomePageState(state)

const user = useUserStore()

watch(
  () => user.userInfo?.avatarResourceId,
  (resourceId) => {
    if (!resourceId) {
      state.avatarUrl.value = ''
      return
    }
    void loadUserAvatarUrl(state, resourceId).catch(handleMyError)
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  revokeHomeAvatarUrl(state)
})
</script>

<template>
  <div class="home-page">
    <HomeHeader />
    <ProfileView />
    <HomeActionsView />
  </div>
</template>

<style scoped>
.home-page {
  max-width: 720px;
  margin: 0 auto;
  padding: 32px 20px 48px;
}
</style>
