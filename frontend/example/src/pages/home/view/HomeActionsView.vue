<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore, useUserStore } from '@/stores'
import HomeActions from '../components/HomeActions.vue'
import { useHomePageState } from '../state'
import { logoutCurrentUser } from '../use-cases'

const router = useRouter()
const auth = useAuthStore()
const user = useUserStore()
const state = useHomePageState()
</script>

<template>
  <HomeActions
    :loading="state.loading.value"
    @logout="logoutCurrentUser({ state, auth, user, router })"
  />
</template>
