<template>
  <AppSection tone="muted">
    <AppHeading eyebrow="Solution" :title="marketingSEO.positioning.category" :description="marketingSEO.positioning.uniqueValueProposition" />
  </AppSection>
</template>

<script setup lang="ts">
const { marketingSEO } = useBrandDNA()
</script>
