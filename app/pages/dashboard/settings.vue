<template><section><h1 class="text-2xl font-bold text-slate-950">Settings</h1><AppEmptyState class="mt-6" title="Workspace settings" description="Add account, team, notification, and security settings here." /></section></template>
<script setup lang="ts">definePageMeta({ layout: 'dashboard', middleware: 'auth' }); useSeo('Settings', 'Dashboard settings.')
</script>
