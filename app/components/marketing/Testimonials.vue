<template>
  <AppSection tone="muted">
    <AppHeading center eyebrow="Customers" title="Built for teams that need polish and speed" />
    <div class="mt-10 grid gap-5 md:grid-cols-3">
      <AppCard v-for="item in testimonials" :key="item.name">
        <p class="text-sm leading-6 text-slate-700">"{{ item.quote }}"</p>
        <p class="mt-5 font-semibold text-slate-950">{{ item.name }}</p>
        <p class="text-sm text-slate-500">{{ item.title }}</p>
      </AppCard>
    </div>
  </AppSection>
</template>

<script setup lang="ts">
import { testimonials } from '~/utils/constants'
</script>
