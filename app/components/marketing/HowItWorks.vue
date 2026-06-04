<template>
  <AppSection>
    <AppHeading eyebrow="Operating model" title="From brand story to operational dashboard" description="Use a single Nuxt system for public growth pages, authenticated product surfaces, and admin management." />
    <div class="mt-10 grid gap-5 md:grid-cols-3">
      <AppCard v-for="(step, index) in steps" :key="step.title">
        <span class="text-sm font-bold text-brand-600">0{{ index + 1 }}</span>
        <h3 class="mt-3 text-lg font-semibold text-slate-950">{{ step.title }}</h3>
        <p class="mt-2 text-sm leading-6 text-slate-600">{{ step.description }}</p>
      </AppCard>
    </div>
  </AppSection>
</template>

<script setup lang="ts">
const steps = [
  { title: 'Customize your brand', description: 'Update constants, navigation, pricing, and page content without rewriting layouts.' },
  { title: 'Capture demand', description: 'Route demo, contact, newsletter, and sales leads through reusable form patterns.' },
  { title: 'Operate securely', description: 'Use middleware, stores, dashboards, admin views, and permissions as a starting point.' }
]
</script>
