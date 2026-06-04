<template>
  <AppBreadcrumb :items="breadcrumbs" />
</template>

<script setup lang="ts">
const props = defineProps<{
  items?: Array<{ label: string, to: string }>
}>()

const { breadcrumbs, schema } = useBreadcrumbs(props.items)
useSchema(schema)
</script>
