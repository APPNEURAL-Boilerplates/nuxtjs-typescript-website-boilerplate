<template>
  <AppSection>
    <AppHeading center eyebrow="Pricing" title="Plans for every stage of growth" />
    <div class="mt-10 grid gap-5 md:grid-cols-3">
      <AppCard v-for="plan in pricingPlans" :key="plan.name">
        <h3 class="text-xl font-bold text-slate-950">{{ plan.name }}</h3>
        <p class="mt-3 text-3xl font-bold text-brand-600">{{ plan.price }}</p>
        <p class="mt-3 text-sm leading-6 text-slate-600">{{ plan.description }}</p>
        <ul class="mt-5 space-y-2 text-sm text-slate-700">
          <li v-for="feature in plan.features" :key="feature">✓ {{ feature }}</li>
        </ul>
        <AppButton class="mt-6 w-full" to="/contact-sales">Talk to sales</AppButton>
      </AppCard>
    </div>
  </AppSection>
</template>

<script setup lang="ts">
import { pricingPlans } from '~/utils/constants'
</script>
