<template>
  <AppSection tone="dark" class="overflow-hidden">
    <div class="grid items-center gap-12 py-8" :class="heroGridClass">
      <div :class="brand.layout.heroVariant === 'centered' || brand.layout.heroVariant === 'gradient' ? 'mx-auto max-w-4xl text-center' : ''">
        <AppBadge>{{ brand.content.tone }} brand system</AppBadge>
        <h1 class="mt-6 text-4xl tracking-normal text-white sm:text-5xl lg:text-6xl">
          {{ brand.identity.tagline }}
        </h1>
        <p class="mt-6 max-w-2xl text-lg leading-8 text-white/75" :class="brand.layout.heroVariant === 'centered' || brand.layout.heroVariant === 'gradient' ? 'mx-auto' : ''">
          {{ brand.identity.description }}
        </p>
        <div class="mt-8 flex flex-col gap-3 sm:flex-row" :class="brand.layout.heroVariant === 'centered' || brand.layout.heroVariant === 'gradient' ? 'justify-center' : ''">
          <AppButton :to="brand.navigation.cta.to">{{ brand.content.primaryCTA }}</AppButton>
          <AppButton variant="secondary" to="/platform/overview">{{ brand.content.secondaryCTA }}</AppButton>
        </div>
      </div>
      <div v-if="brand.layout.heroVariant !== 'centered' && brand.layout.heroVariant !== 'gradient'" class="rounded-none border border-white/10 bg-white/10 p-5 shadow-enterprise backdrop-blur">
        <div class="grid gap-4">
          <div v-for="metric in metrics" :key="metric.label" class="rounded-none bg-white p-5">
            <p class="text-3xl font-bold text-[var(--brand-text)]">{{ metric.value }}</p>
            <p class="mt-1 text-sm text-[var(--brand-muted)]">{{ metric.label }}</p>
          </div>
        </div>
      </div>
    </div>
  </AppSection>
</template>

<script setup lang="ts">
const { brand } = useBrandDNA()
const metrics = [
  { value: '1', label: 'BrandDNA file controls the website' },
  { value: '4', label: 'example brands ready to switch' },
  { value: '95', label: 'page files using shared sections' }
]
const heroGridClass = computed(() => brand.value.layout.heroVariant === 'centered' || brand.value.layout.heroVariant === 'gradient' ? 'lg:grid-cols-1' : 'lg:grid-cols-[1.05fr_0.95fr]')
</script>
