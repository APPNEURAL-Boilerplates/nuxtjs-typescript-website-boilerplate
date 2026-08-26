<template>
  <div class="overflow-hidden rounded-none border border-slate-200 bg-white">
    <table class="min-w-full divide-y divide-slate-200 text-sm">
      <thead class="bg-slate-50 text-left text-slate-600">
        <tr><th v-for="column in columns" :key="column.key" class="px-4 py-3 font-semibold">{{ column.label }}</th></tr>
      </thead>
      <tbody class="divide-y divide-slate-100">
        <tr v-for="(row, index) in rows" :key="index">
          <td v-for="column in columns" :key="column.key" class="px-4 py-3 text-slate-700">{{ row[column.key] }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
defineProps<{ columns: Array<{ key: string, label: string }>, rows: Array<Record<string, string | number>> }>()
</script>
