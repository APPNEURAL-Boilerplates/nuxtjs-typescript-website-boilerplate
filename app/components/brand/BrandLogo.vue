<template>
  <NuxtLink to="/" class="flex items-center gap-3 font-bold text-[var(--brand-text)]">
    <span class="grid size-9 place-items-center text-white" :class="[brandDNA.getButtonClass('primary'), 'p-0']">
      {{ initials }}
    </span>
    <span>{{ brand.identity.name }}</span>
  </NuxtLink>
</template>

<script setup lang="ts">
const brandDNA = useBrandDNA()
const brand = computed(() => brandDNA.brand.value)
const initials = computed(() => brand.value.identity.name.split(/\s+/).map((word) => word[0]).join('').slice(0, 2).toUpperCase())
</script>
