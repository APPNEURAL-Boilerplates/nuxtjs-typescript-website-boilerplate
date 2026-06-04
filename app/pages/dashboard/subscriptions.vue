<template><section><h1 class="text-2xl font-bold text-slate-950">Subscriptions</h1><AppEmptyState class="mt-6" title="Subscriptions" description="Manage plans, seats, renewals, and invoices." /></section></template>
<script setup lang="ts">definePageMeta({ layout: 'dashboard', middleware: 'auth' }); useSeo('Subscriptions', 'Subscriptions.')
</script>
