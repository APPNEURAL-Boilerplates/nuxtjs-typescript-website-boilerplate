<template><PageScaffold :title="titleCase(String(route.params.slug))" description="Nested documentation page for guides, references, SDKs, and platform concepts." /></template>
<script setup lang="ts">import { titleCase } from '~/utils/formatters'; const route = useRoute(); useSeo('Documentation', 'Documentation page.')
</script>
