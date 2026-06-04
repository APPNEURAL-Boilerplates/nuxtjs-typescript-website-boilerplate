<template>
  <AppSection>
    <AppHeading eyebrow="Comparison" title="Buyer-fit comparison structure" description="Use this section to compare alternatives honestly around fit, tradeoffs, trust, and implementation speed." />
    <div class="mt-8">
      <AppTable :columns="columns" :rows="rows" />
    </div>
  </AppSection>
</template>

<script setup lang="ts">
const { brand, marketingSEO } = useBrandDNA()

const columns = [
  { key: 'criteria', label: 'Criteria' },
  { key: 'brand', label: brand.value.identity.name },
  { key: 'alternative', label: 'Alternative' }
]

const rows = computed(() => marketingSEO.value.positioning.differentiation.slice(0, 5).map((item) => ({
  criteria: item,
  brand: 'Built into the positioning and conversion flow',
  alternative: 'Evaluate based on proof, buyer fit, and implementation needs'
})))
</script>
