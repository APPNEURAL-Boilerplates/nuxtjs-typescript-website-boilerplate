<template>
  <AppSection tone="muted">
    <AppHeading center eyebrow="Social proof" title="Trust signals for serious buyers" />
    <div class="mt-10 grid gap-5 md:grid-cols-3">
      <AppCard v-for="section in marketingSEO.conversion.socialProofSections" :key="section">
        <h3 class="text-base font-semibold capitalize text-slate-950">{{ section }}</h3>
        <p class="mt-3 text-sm leading-6 text-slate-600">Add real evidence here: testimonials, metrics, reviews, customer logos, or expert validation.</p>
      </AppCard>
    </div>
  </AppSection>
</template>

<script setup lang="ts">
const { marketingSEO } = useBrandDNA()
</script>
