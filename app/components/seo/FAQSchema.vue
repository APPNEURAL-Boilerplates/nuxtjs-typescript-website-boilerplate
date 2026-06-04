<script setup lang="ts">
import { faqSchema } from '~/utils/schema'

const props = defineProps<{
  items: Array<{ question: string, answer: string }>
}>()

useSchema(() => faqSchema(props.items))
</script>

<template>
  <span class="hidden" aria-hidden="true" />
</template>
