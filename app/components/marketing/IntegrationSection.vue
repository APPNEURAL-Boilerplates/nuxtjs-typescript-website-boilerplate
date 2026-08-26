<template>
  <AppSection>
    <AppHeading center eyebrow="Integrations" title="Connect the systems your business already runs" />
    <div class="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
      <div v-for="item in integrations" :key="item" class="rounded-none border border-slate-200 bg-white p-5 text-center font-semibold text-slate-700">{{ item }}</div>
    </div>
  </AppSection>
</template>

<script setup lang="ts">
import { integrations } from '~/utils/constants'
</script>
