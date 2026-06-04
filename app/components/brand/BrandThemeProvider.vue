<template>
  <div :data-brand="activeBrandKey">
    <slot />
  </div>
</template>

<script setup lang="ts">
const { activeBrandKey } = useBrandDNA()
</script>
