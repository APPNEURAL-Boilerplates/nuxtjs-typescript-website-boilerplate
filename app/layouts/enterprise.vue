<template>
  <div class="min-h-screen bg-[var(--brand-background)]">
    <AppHeader />
    <div class="border-b border-[var(--brand-border)] bg-[var(--brand-surface)] py-3">
      <AppContainer>
        <p class="text-sm text-[var(--brand-muted)]">{{ brand.identity.tagline }}</p>
      </AppContainer>
    </div>
    <slot />
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
const { brand } = useBrandDNA()
</script>
