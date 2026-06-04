<template>
  <AppSection tone="muted">
    <AppHeading center eyebrow="Objections" title="Answer buying concerns before the form" />
    <div class="mx-auto mt-10 max-w-3xl">
      <AppAccordion :items="items" />
    </div>
  </AppSection>
</template>

<script setup lang="ts">
const { marketingSEO } = useBrandDNA()

const items = computed(() => [
  {
    question: `How is this different from ${marketingSEO.value.positioning.competitors[0] || 'other options'}?`,
    answer: marketingSEO.value.positioning.differentiation.join(', ')
  },
  {
    question: 'Why should visitors trust this brand?',
    answer: marketingSEO.value.positioning.trustFactors.join(', ')
  },
  {
    question: 'What happens after a visitor converts?',
    answer: `Route them to ${marketingSEO.value.conversion.primaryCTA}, then track the event and connect it to the sales or onboarding workflow.`
  }
])
</script>
