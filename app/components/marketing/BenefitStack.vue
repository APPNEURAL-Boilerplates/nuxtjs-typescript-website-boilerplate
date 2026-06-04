<template>
  <AppSection>
    <AppHeading eyebrow="Benefits" title="Benefit-driven copy stack" />
    <div class="mt-8 grid gap-4 md:grid-cols-3">
      <AppCard v-for="keyword in marketingSEO.keywords.secondary.slice(0, 6)" :key="keyword">
        <h3 class="text-base font-semibold text-slate-950">{{ keyword }}</h3>
        <p class="mt-3 text-sm leading-6 text-slate-600">Connect this benefit to a user outcome, proof point, internal link, and CTA.</p>
      </AppCard>
    </div>
  </AppSection>
</template>

<script setup lang="ts">
const { marketingSEO } = useBrandDNA()
</script>
