<script setup lang="ts">
import { useUserStore } from '@/stores'
import ProfileCard from '../components/ProfileCard.vue'
import { useHomePageState } from '../state'

const user = useUserStore()
const { avatarUrl } = useHomePageState()
</script>

<template>
  <ProfileCard v-if="user.userInfo" :user="user.userInfo" :avatar-url="avatarUrl" />
</template>
