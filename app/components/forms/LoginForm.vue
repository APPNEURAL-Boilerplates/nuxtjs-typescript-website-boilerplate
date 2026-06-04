<template>
  <form class="space-y-4" @submit.prevent="submit">
    <AppInput v-model="email" label="Email" required type="email" />
    <AppInput v-model="password" label="Password" required type="password" />
    <AppButton class="w-full" type="submit">Login</AppButton>
  </form>
</template>

<script setup lang="ts">
const auth = useAuthStore()
const email = ref('admin@example.com')
const password = ref('password')

async function submit() {
  await auth.login({ email: email.value, password: password.value })
  await navigateTo('/dashboard')
}
</script>
