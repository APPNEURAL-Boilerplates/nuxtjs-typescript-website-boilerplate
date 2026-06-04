<template>
  <AppSection tone="muted">
    <AppHeading center eyebrow="Capabilities" title="Everything an enterprise website foundation needs" description="Reusable sections, typed data, routing, server APIs, and business-ready patterns keep product teams moving." />
    <div class="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      <AppCard v-for="feature in features" :key="feature.title">
        <h3 class="text-lg font-semibold text-slate-950">{{ feature.title }}</h3>
        <p class="mt-3 text-sm leading-6 text-slate-600">{{ feature.description }}</p>
      </AppCard>
    </div>
  </AppSection>
</template>

<script setup lang="ts">
import { features } from '~/utils/constants'
</script>
