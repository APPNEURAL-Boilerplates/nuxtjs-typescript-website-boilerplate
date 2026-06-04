<template>
  <NuxtLayout name="blank">
    <main class="grid min-h-screen place-items-center bg-slate-950 p-6 text-white">
      <div class="max-w-lg text-center">
        <p class="text-sm font-bold uppercase tracking-normal text-brand-100">Error {{ error?.statusCode || 500 }}</p>
        <h1 class="mt-4 text-4xl font-bold">{{ title }}</h1>
        <p class="mt-4 text-slate-300">{{ error?.message || 'Something went wrong.' }}</p>
        <AppButton class="mt-8" to="/">Return home</AppButton>
      </div>
    </main>
  </NuxtLayout>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const title = computed(() => props.error?.statusCode === 404 ? 'Page not found' : 'Unexpected error')

</script>
