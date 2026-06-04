<template>
  <AppSection>
    <AppHeading eyebrow="Problem" title="The market pain this page should own" :description="marketingSEO.positioning.primaryProblem" />
  </AppSection>
</template>

<script setup lang="ts">
const { marketingSEO } = useBrandDNA()
</script>
