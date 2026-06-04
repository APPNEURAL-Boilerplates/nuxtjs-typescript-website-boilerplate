<template><PageScaffold :title="titleCase(String(route.params.slug))" description="Case study detail page with challenge, solution, implementation, and results." /></template>
<script setup lang="ts">import { titleCase } from '~/utils/formatters'; const route = useRoute(); useSeo(titleCase(String(route.params.slug)), 'Case study detail.')
</script>
