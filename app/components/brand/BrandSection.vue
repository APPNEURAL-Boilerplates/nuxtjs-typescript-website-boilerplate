<template>
  <AppSection :tone="tone">
    <slot />
  </AppSection>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ tone?: 'light' | 'dark' | 'muted' }>(), { tone: 'light' })
</script>
