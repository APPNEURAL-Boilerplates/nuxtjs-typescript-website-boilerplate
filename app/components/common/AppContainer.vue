<template>
  <div :class="brandDNA.getContainerClass()">
    <slot />
  </div>
</template>

<script setup lang="ts">
const brandDNA = useBrandDNA()
</script>
