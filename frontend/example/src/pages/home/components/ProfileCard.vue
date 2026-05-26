<script setup lang="ts">
import type { IUserResult } from 'contracts'

defineProps<{
  user: IUserResult
  avatarUrl: string
}>()
</script>

<template>
  <section class="profile-card">
    <div class="profile-card__avatar">
      <img v-if="avatarUrl" :src="avatarUrl" alt="avatar" />
      <span v-else>{{ user.nickname.slice(0, 1) || 'U' }}</span>
    </div>

    <dl>
      <div><dt>账号</dt><dd>{{ user.account }}</dd></div>
      <div><dt>昵称</dt><dd>{{ user.nickname }}</dd></div>
      <div><dt>邮箱</dt><dd>{{ user.email || '—' }}</dd></div>
      <div><dt>手机</dt><dd>{{ user.phone || '—' }}</dd></div>
    </dl>
  </section>
</template>

<style scoped>
.profile-card {
  border: 1px solid var(--color-border);
  border-radius: 18px;
  padding: 20px 22px;
  background: color-mix(in srgb, var(--color-background) 94%, white);
}

.profile-card__avatar {
  width: 96px;
  height: 96px;
  border-radius: 999px;
  overflow: hidden;
  display: grid;
  place-items: center;
  margin-bottom: 18px;
  background: rgba(37, 99, 235, 0.12);
  color: #2563eb;
  font-size: 32px;
  font-weight: 700;
}

.profile-card__avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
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
</style>
