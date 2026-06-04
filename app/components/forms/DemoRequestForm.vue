<template>
  <form class="space-y-4" @submit.prevent="submit">
    <AppInput v-model="form.name" label="Name" required />
    <AppInput v-model="form.email" label="Work email" required type="email" />
    <AppInput v-model="form.company" label="Company" required />
    <AppSelect v-model="form.teamSize" label="Team size" :options="teamSizes" />
    <AppTextarea v-model="form.message" label="Goals" placeholder="Tell us what you want to build." />
    <AppButton type="submit" :loading="loading">Request demo</AppButton>
  </form>
</template>

<script setup lang="ts">
const ui = useUiStore()
const loading = ref(false)
const form = reactive({ name: '', email: '', company: '', teamSize: '11-50', message: '' })
const teamSizes = [
  { label: '1-10', value: '1-10' },
  { label: '11-50', value: '11-50' },
  { label: '51-250', value: '51-250' },
  { label: '251+', value: '251+' }
]

async function submit() {
  loading.value = true
  await $fetch('/api/demo-request', { method: 'POST', body: form })
  loading.value = false
  ui.toast('Demo request submitted')
}
</script>
