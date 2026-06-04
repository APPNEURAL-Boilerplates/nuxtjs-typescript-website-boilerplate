<template>
  <section class="py-16 sm:py-20" :class="tone === 'dark' ? 'enterprise-gradient text-white' : tone === 'muted' ? 'bg-slate-100' : 'bg-white'">
    <AppContainer>
      <slot />
    </AppContainer>
  </section>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ tone?: 'light' | 'dark' | 'muted' }>(), { tone: 'light' })
</script>
