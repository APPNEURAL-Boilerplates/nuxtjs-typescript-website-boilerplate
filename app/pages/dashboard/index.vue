<template><section><h1 class="text-2xl font-bold text-slate-950">Dashboard</h1><div class="mt-6 grid gap-5 md:grid-cols-3"><DashboardMetricCard label="Leads" value="1,248" /><DashboardMetricCard label="Active users" value="18.6k" /><DashboardMetricCard label="API usage" value="92%" /></div></section></template>
<script setup lang="ts">definePageMeta({ layout: 'dashboard', middleware: 'auth' }); useSeo('Dashboard', 'User dashboard.')
</script>
