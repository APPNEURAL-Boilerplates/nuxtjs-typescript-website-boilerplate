<template>
  <AppSection tone="muted">
    <AppHeading center eyebrow="FAQs" title="Answers before you ship" />
    <div class="mx-auto mt-10 max-w-3xl">
      <AppAccordion :items="faqs" />
    </div>
  </AppSection>
</template>

<script setup lang="ts">
import { faqs } from '~/utils/constants'
</script>
