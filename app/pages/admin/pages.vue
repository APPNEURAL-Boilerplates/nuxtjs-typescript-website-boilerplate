<template><section><h1 class="text-2xl font-bold text-slate-950">Pages</h1><div class="mt-6"><AdminDataTable /></div></section></template>
<script setup lang="ts">definePageMeta({ layout: 'admin', middleware: 'admin' }); useSeo('Admin Pages', 'Manage pages.')
</script>
