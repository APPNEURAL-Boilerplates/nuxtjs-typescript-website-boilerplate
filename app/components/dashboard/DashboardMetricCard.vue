<template>
  <AppCard>
    <p class="text-sm text-slate-500">{{ label }}</p>
    <p class="mt-2 text-3xl font-bold text-slate-950">{{ value }}</p>
  </AppCard>
</template>

<script setup lang="ts">
defineProps<{ label: string, value: string }>()
</script>
