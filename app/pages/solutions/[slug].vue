<template><PageScaffold :title="titleCase(String(route.params.slug))" description="A dynamic solution detail route for custom solution campaigns and SEO pages." /></template>
<script setup lang="ts">import { titleCase } from '~/utils/formatters'; const route = useRoute(); useSeo(titleCase(String(route.params.slug)), 'Solution detail page.')
</script>
