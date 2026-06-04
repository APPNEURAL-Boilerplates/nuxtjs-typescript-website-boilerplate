<template>
  <AppSection>
    <AppHeading center eyebrow="Case studies" title="Proof pages for EEAT and conversion" />
    <div class="mt-10 grid gap-5 md:grid-cols-2">
      <AppCard v-for="study in caseStudies" :key="study.slug">
        <h3 class="text-lg font-semibold text-slate-950">{{ study.title }}</h3>
        <p class="mt-3 text-sm leading-6 text-slate-600">{{ study.excerpt }}</p>
        <AppButton class="mt-5" variant="secondary" :to="`/case-studies/${study.slug}`">Read case study</AppButton>
      </AppCard>
    </div>
  </AppSection>
</template>

<script setup lang="ts">
import { caseStudies } from '~/utils/constants'
</script>
