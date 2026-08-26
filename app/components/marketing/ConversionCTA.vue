<template>
  <div class="rounded-none border border-slate-200 bg-white p-6 shadow-sm">
    <h2 class="text-2xl font-bold tracking-normal text-slate-950">{{ title }}</h2>
    <p class="mt-3 text-sm leading-6 text-slate-600">{{ description }}</p>
    <div class="mt-6 flex flex-col gap-3 sm:flex-row">
      <AppButton :to="brand.navigation.cta.to" @click="trackCtaClick(marketingSEO.conversion.primaryCTA, location)">
        {{ marketingSEO.conversion.primaryCTA }}
      </AppButton>
      <AppButton variant="secondary" to="/contact" @click="trackCtaClick(marketingSEO.conversion.secondaryCTA, location)">
        {{ marketingSEO.conversion.secondaryCTA }}
      </AppButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { trackCtaClick } from '~/utils/analytics'

withDefaults(defineProps<{
  title?: string
  description?: string
  location?: string
}>(), {
  title: 'Ready to turn search demand into pipeline?',
  description: 'Use the configured CTA strategy, lead forms, trust sections, and analytics events to move qualified visitors forward.',
  location: 'conversion_cta'
})

const { brand, marketingSEO } = useBrandDNA()
</script>
