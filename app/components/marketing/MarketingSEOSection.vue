<template>
  <AppSection tone="muted">
    <div class="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
      <div>
        <AppBadge>MarketingSEO DNA</AppBadge>
        <h2 class="mt-5 text-3xl text-[var(--brand-text)] sm:text-4xl">
          Built for discoverability, authority, trust, and conversion.
        </h2>
        <p class="mt-5 leading-7 text-[var(--brand-muted)]">
          Every BrandDNA profile includes positioning, keyword clusters, content strategy, schema defaults, conversion assets, analytics flags, and performance targets. It gives teams the foundation needed to compete for high-value search visibility without claiming guaranteed rankings.
        </p>
        <div class="mt-6 flex flex-col gap-3 sm:flex-row">
          <AppButton :to="brand.navigation.cta.to">{{ marketingSEO.conversion.primaryCTA }}</AppButton>
          <AppButton variant="secondary" to="/resources">View content strategy</AppButton>
        </div>
      </div>
      <div class="grid gap-4 md:grid-cols-2">
        <AppCard>
          <h3 class="font-semibold text-[var(--brand-text)]">Primary Keywords</h3>
          <ul class="mt-4 space-y-2 text-sm text-[var(--brand-muted)]">
            <li v-for="keyword in marketingSEO.keywords.primary" :key="keyword">{{ keyword }}</li>
          </ul>
        </AppCard>
        <AppCard>
          <h3 class="font-semibold text-[var(--brand-text)]">Trust Factors</h3>
          <ul class="mt-4 space-y-2 text-sm text-[var(--brand-muted)]">
            <li v-for="factor in marketingSEO.positioning.trustFactors" :key="factor">{{ factor }}</li>
          </ul>
        </AppCard>
        <AppCard>
          <h3 class="font-semibold text-[var(--brand-text)]">Pillar Pages</h3>
          <ul class="mt-4 space-y-2 text-sm text-[var(--brand-muted)]">
            <li v-for="page in marketingSEO.contentStrategy.pillarPages" :key="page.slug">{{ page.title }}</li>
          </ul>
        </AppCard>
        <AppCard>
          <h3 class="font-semibold text-[var(--brand-text)]">Conversion Assets</h3>
          <ul class="mt-4 space-y-2 text-sm text-[var(--brand-muted)]">
            <li v-for="leadMagnet in marketingSEO.conversion.leadMagnets" :key="leadMagnet">{{ leadMagnet }}</li>
          </ul>
        </AppCard>
      </div>
    </div>
  </AppSection>
</template>

<script setup lang="ts">
const { brand, marketingSEO } = useBrandDNA()
</script>
