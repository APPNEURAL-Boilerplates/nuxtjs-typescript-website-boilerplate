<template>
  <nav class="flex items-center justify-between gap-4">
    <AppButton variant="secondary" :disabled="page <= 1" @click="$emit('update:page', page - 1)">Previous</AppButton>
    <span class="text-sm text-slate-600">Page {{ page }} of {{ totalPages }}</span>
    <AppButton variant="secondary" :disabled="page >= totalPages" @click="$emit('update:page', page + 1)">Next</AppButton>
  </nav>
</template>

<script setup lang="ts">
defineProps<{ page: number, totalPages: number }>()
defineEmits<{ 'update:page': [page: number] }>()
</script>
