<template>
  <nav class="text-sm text-slate-500" aria-label="Breadcrumb">
    <ol class="flex flex-wrap items-center gap-2">
      <li><NuxtLink class="hover:text-brand-600" to="/">Home</NuxtLink></li>
      <li v-for="item in items" :key="item.to" class="flex items-center gap-2">
        <span>/</span>
        <NuxtLink class="hover:text-brand-600" :to="item.to">{{ item.label }}</NuxtLink>
      </li>
    </ol>
  </nav>
</template>

<script setup lang="ts">
defineProps<{ items: Array<{ label: string, to: string }> }>()
</script>
