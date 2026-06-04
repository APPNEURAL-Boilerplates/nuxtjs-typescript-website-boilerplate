<template>
  <div class="flex flex-wrap gap-3">
    <AppBadge v-for="factor in marketingSEO.positioning.trustFactors" :key="factor">{{ factor }}</AppBadge>
  </div>
</template>

<script setup lang="ts">
const { marketingSEO } = useBrandDNA()
</script>
