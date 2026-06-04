<template>
  <AppSection tone="dark">
    <div class="mx-auto max-w-3xl text-center">
      <h2 class="text-3xl font-bold text-white sm:text-4xl">{{ title }}</h2>
      <p class="mt-4 text-slate-300">{{ description }}</p>
      <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <AppButton to="/get-started">Get started</AppButton>
        <AppButton variant="secondary" to="/schedule-demo">Schedule demo</AppButton>
      </div>
    </div>
  </AppSection>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ title?: string, description?: string }>(), {
  title: 'Start with an enterprise-grade Nuxt foundation',
  description: 'Ship a polished public website, conversion system, dashboard, and admin foundation from one clean boilerplate.'
})
</script>
