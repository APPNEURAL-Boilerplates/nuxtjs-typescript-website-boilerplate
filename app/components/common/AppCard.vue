<template>
  <article class="p-6" :class="brandDNA.getCardClass()">
    <slot />
  </article>
</template>

<script setup lang="ts">
const brandDNA = useBrandDNA()
</script>
