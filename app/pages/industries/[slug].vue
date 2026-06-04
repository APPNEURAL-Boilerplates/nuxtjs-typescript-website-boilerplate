<template><PageScaffold :title="titleCase(String(route.params.slug))" description="A dynamic industry detail page for vertical-specific messaging and SEO campaigns." /></template>
<script setup lang="ts">import { titleCase } from '~/utils/formatters'; const route = useRoute(); useSeo(titleCase(String(route.params.slug)), 'Industry detail page.')
</script>
