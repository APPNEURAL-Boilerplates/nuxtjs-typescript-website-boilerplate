<template>
  <div class="divide-y divide-slate-200 rounded-none border border-slate-200 bg-white">
    <details v-for="item in items" :key="item.question" class="group p-5">
      <summary class="cursor-pointer list-none font-semibold text-slate-950">{{ item.question }}</summary>
      <p class="mt-3 text-sm leading-6 text-slate-600">{{ item.answer }}</p>
    </details>
  </div>
</template>

<script setup lang="ts">
defineProps<{ items: Array<{ question: string, answer: string }> }>()
</script>
