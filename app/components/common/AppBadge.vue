<template>
  <span class="inline-flex items-center rounded-none px-3 py-1 text-xs font-semibold" :class="badgeClass">
    <slot />
  </span>
</template>

<script setup lang="ts">
const { brand } = useBrandDNA()
const badgeClass = computed(() => {
  if (brand.value.components.badgeVariant === 'solid') return 'bg-[var(--brand-primary)] text-white'
  if (brand.value.components.badgeVariant === 'outline') return 'border border-[var(--brand-primary)] text-[var(--brand-primary)]'
  return 'border border-[var(--brand-border)] bg-[var(--brand-primary)]/10 text-[var(--brand-primary)]'
})
</script>
