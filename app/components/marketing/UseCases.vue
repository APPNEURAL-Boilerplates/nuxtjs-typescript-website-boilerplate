<template>
  <AppSection>
    <AppHeading center eyebrow="Use cases" title="Designed for many enterprise motions" />
    <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <AppCard v-for="item in items" :key="item">{{ item }}</AppCard>
    </div>
  </AppSection>
</template>

<script setup lang="ts">
const items = ['AI platform launches', 'SaaS product websites', 'Corporate portals', 'Training platforms', 'Admin dashboards', 'Partner ecosystems', 'Sales funnels', 'Developer platforms']
</script>
