<template>
  <CTASection :title="title" :description="description" />
</template>

<script setup lang="ts">
const { brand } = useBrandDNA()
const title = computed(() => `Start building with ${brand.value.identity.name}`)
const description = computed(() => brand.value.identity.description)
</script>
