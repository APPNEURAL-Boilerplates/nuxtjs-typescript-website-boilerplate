<template>
  <AppSection tone="dark" class="overflow-hidden">
    <div class="grid items-center gap-12 py-8 lg:grid-cols-[1.05fr_0.95fr]">
      <div>
        <AppBadge>Enterprise Nuxt Boilerplate</AppBadge>
        <h1 class="mt-6 text-4xl font-bold tracking-normal text-white sm:text-5xl lg:text-6xl">
          Build premium SaaS and AI platform websites faster.
        </h1>
        <p class="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
          A complete Nuxt 4 foundation with reusable components, SEO-ready pages, server APIs, Pinia stores, middleware, dashboards, and admin structure.
        </p>
        <div class="mt-8 flex flex-col gap-3 sm:flex-row">
          <AppButton to="/request-demo">Request demo</AppButton>
          <AppButton variant="secondary" to="/platform/overview">Explore platform</AppButton>
        </div>
      </div>
      <div class="rounded-lg border border-white/10 bg-white/10 p-5 shadow-enterprise backdrop-blur">
        <div class="grid gap-4">
          <div v-for="metric in metrics" :key="metric.label" class="rounded-lg bg-white p-5">
            <p class="text-3xl font-bold text-slate-950">{{ metric.value }}</p>
            <p class="mt-1 text-sm text-slate-600">{{ metric.label }}</p>
          </div>
        </div>
      </div>
    </div>
  </AppSection>
</template>

<script setup lang="ts">
const metrics = [
  { value: '80+', label: 'starter pages and routes' },
  { value: '40+', label: 'reusable components and sections' },
  { value: '5', label: 'server API route templates' }
]
</script>
