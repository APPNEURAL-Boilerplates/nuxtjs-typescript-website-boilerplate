<template>
  <AppSection tone="dark">
    <div class="grid gap-8 md:grid-cols-[1fr_0.8fr] md:items-center">
      <div>
        <AppBadge>Lead magnet</AppBadge>
        <h2 class="mt-5 text-3xl font-bold tracking-normal text-white">Capture demand with useful assets</h2>
        <p class="mt-4 text-slate-300">Offer practical resources that match search intent and help qualified visitors move toward a demo, trial, call, or newsletter.</p>
      </div>
      <AppCard>
        <ul class="space-y-3 text-sm text-slate-700">
          <li v-for="item in marketingSEO.conversion.leadMagnets" :key="item">{{ item }}</li>
        </ul>
      </AppCard>
    </div>
  </AppSection>
</template>

<script setup lang="ts">
const { marketingSEO } = useBrandDNA()
</script>
