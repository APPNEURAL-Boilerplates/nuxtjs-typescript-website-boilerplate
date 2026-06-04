<template>
  <section :class="brandDNA.getSectionClass(tone)">
    <AppContainer>
      <slot />
    </AppContainer>
  </section>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ tone?: 'light' | 'dark' | 'muted' }>(), { tone: 'light' })
const brandDNA = useBrandDNA()
</script>
