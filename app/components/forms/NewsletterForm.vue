<template>
  <form class="flex flex-col gap-3 sm:flex-row" @submit.prevent="submit">
    <AppInput v-model="email" class="flex-1" aria-label="Email" required type="email" placeholder="you@company.com" />
    <AppButton type="submit" :loading="loading">Subscribe</AppButton>
  </form>
</template>

<script setup lang="ts">
const ui = useUiStore()
const email = ref('')
const loading = ref(false)

async function submit() {
  loading.value = true
  await $fetch('/api/newsletter', { method: 'POST', body: { email: email.value } })
  email.value = ''
  loading.value = false
  ui.toast('Subscribed')
}
</script>
