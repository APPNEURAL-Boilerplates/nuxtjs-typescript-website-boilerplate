<script setup lang="ts">
const props = defineProps<{
  title: string
  description: string
}>()

useSeo(props.title, props.description)
</script>

<template>
  <span class="hidden" aria-hidden="true" />
</template>
