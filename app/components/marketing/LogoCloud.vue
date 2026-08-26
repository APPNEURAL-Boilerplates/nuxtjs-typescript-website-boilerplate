<template>
  <AppSection>
    <p class="text-center text-sm font-semibold uppercase tracking-normal text-slate-500">Trusted by teams building modern enterprise platforms</p>
    <div class="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
      <div v-for="logo in logos" :key="logo" class="grid h-16 place-items-center rounded-none border border-slate-200 bg-white text-sm font-bold text-slate-500">{{ logo }}</div>
    </div>
  </AppSection>
</template>

<script setup lang="ts">
const logos = ['Atlas', 'Northstar', 'Signal', 'Vertex', 'BluePeak', 'Apex', 'Orbit', 'Nexus']
</script>
