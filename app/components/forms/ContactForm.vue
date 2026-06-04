<template>
  <form class="space-y-4" @submit.prevent="submit">
    <AppInput v-model="form.name" label="Name" required placeholder="Jane Doe" />
    <AppInput v-model="form.email" label="Email" required type="email" placeholder="jane@company.com" />
    <AppInput v-model="form.company" label="Company" placeholder="Acme Inc." />
    <AppTextarea v-model="form.message" label="Message" required placeholder="How can we help?" />
    <AppButton type="submit" :loading="loading">Send message</AppButton>
  </form>
</template>

<script setup lang="ts">
const ui = useUiStore()
const loading = ref(false)
const form = reactive({ name: '', email: '', company: '', message: '' })

async function submit() {
  loading.value = true
  await $fetch('/api/contact', { method: 'POST', body: form })
  loading.value = false
  ui.toast('Message sent')
}
</script>
