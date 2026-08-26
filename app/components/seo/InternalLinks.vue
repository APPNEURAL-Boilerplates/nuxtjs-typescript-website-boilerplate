<template>
  <AppSection tone="muted">
    <AppHeading eyebrow="Internal links" title="Explore related pages" description="Strengthen topical depth with clear paths into related authority pages." />
    <div class="mt-8 grid gap-4 md:grid-cols-3">
      <NuxtLink
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        class="rounded-none border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-sm"
      >
        <h3 class="text-base font-semibold text-slate-950">{{ link.label }}</h3>
        <p class="mt-2 text-sm leading-6 text-slate-600">{{ link.description }}</p>
      </NuxtLink>
    </div>
  </AppSection>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  links?: Array<{ label: string, to: string, description: string }>
}>(), {
  links: () => [
    { label: 'Features', to: '/features', description: 'Product capabilities and platform strengths.' },
    { label: 'Use cases', to: '/use-cases', description: 'Buyer and industry outcome pages.' },
    { label: 'Guides', to: '/guides', description: 'Educational content built around search intent.' }
  ]
})
</script>
