<template>
  <AppSection>
    <AppHeading center eyebrow="Differentiation" title="Why buyers should choose this brand" />
    <div class="mt-10 grid gap-5 md:grid-cols-3">
      <AppCard v-for="item in marketingSEO.positioning.differentiation" :key="item">
        <h3 class="text-base font-semibold text-slate-950">{{ item }}</h3>
        <p class="mt-3 text-sm leading-6 text-slate-600">Turn this proof point into specific copy, visuals, metrics, and internal links for the final brand website.</p>
      </AppCard>
    </div>
  </AppSection>
</template>

<script setup lang="ts">
const { marketingSEO } = useBrandDNA()
</script>
