<template><section><h1 class="text-2xl font-bold text-slate-950">Usage</h1><div class="mt-6 grid gap-5 md:grid-cols-3"><DashboardMetricCard label="Requests" value="420k" /><DashboardMetricCard label="Storage" value="64 GB" /><DashboardMetricCard label="Seats" value="84" /></div></section></template>
<script setup lang="ts">definePageMeta({ layout: 'dashboard', middleware: 'auth' }); useSeo('Usage', 'Usage dashboard.')
</script>
