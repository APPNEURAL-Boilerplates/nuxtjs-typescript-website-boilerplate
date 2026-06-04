<template>
  <AppTable :columns="columns" :rows="rows" />
</template>

<script setup lang="ts">
const columns = [
  { key: 'name', label: 'Name' },
  { key: 'status', label: 'Status' },
  { key: 'updated', label: 'Updated' }
]
const rows = [
  { name: 'Homepage', status: 'Published', updated: 'Today' },
  { name: 'Pricing', status: 'Draft', updated: 'Yesterday' },
  { name: 'Security', status: 'Review', updated: 'This week' }
]
</script>
