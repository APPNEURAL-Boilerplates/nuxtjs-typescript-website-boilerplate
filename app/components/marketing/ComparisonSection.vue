<template>
  <AppSection>
    <AppHeading center eyebrow="Comparison" title="A complete foundation instead of a small demo" />
    <div class="mt-10">
      <AppTable :columns="columns" :rows="rows" />
    </div>
  </AppSection>
</template>

<script setup lang="ts">
const columns = [
  { key: 'capability', label: 'Capability' },
  { key: 'starter', label: 'Starter template' },
  { key: 'enterprise', label: 'This boilerplate' }
]
const rows = [
  { capability: 'Public pages', starter: 'Few', enterprise: 'Complete route library' },
  { capability: 'Auth and admin', starter: 'Rare', enterprise: 'Layouts, pages, middleware' },
  { capability: 'Server APIs', starter: 'Minimal', enterprise: 'Lead and health endpoints' }
]
</script>
