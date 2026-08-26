<template>
  <div class="rounded-none border border-dashed border-slate-300 bg-white p-10 text-center">
    <h3 class="text-lg font-semibold text-slate-950">{{ title }}</h3>
    <p class="mx-auto mt-2 max-w-md text-sm text-slate-600">{{ description }}</p>
    <div v-if="$slots.default" class="mt-6"><slot /></div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ title: string, description: string }>()
</script>
