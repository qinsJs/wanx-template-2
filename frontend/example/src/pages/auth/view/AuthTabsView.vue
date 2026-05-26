<script setup lang="ts">
import type { AuthTab } from '../state'
import { useAuthPageState } from '../state'
import AuthTabs from '../components/AuthTabs.vue'

const state = useAuthPageState()

function onTabChange(tab: AuthTab) {
  state.tab.value = tab
}
</script>

<template>
  <AuthTabs :active-tab="state.tab.value" @change="onTabChange" />
</template>
