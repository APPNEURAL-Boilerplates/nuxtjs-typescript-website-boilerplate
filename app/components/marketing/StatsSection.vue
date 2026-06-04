<template>
  <AppSection>
    <div class="grid gap-5 text-center sm:grid-cols-3">
      <div v-for="stat in stats" :key="stat.label">
        <p class="text-4xl font-bold text-brand-600">{{ stat.value }}</p>
        <p class="mt-2 text-sm text-slate-600">{{ stat.label }}</p>
      </div>
    </div>
  </AppSection>
</template>

<script setup lang="ts">
const stats = [
  { value: '99%', label: 'reuse-ready architecture' },
  { value: '24/7', label: 'platform messaging support' },
  { value: '100+', label: 'business page patterns' }
]
</script>
