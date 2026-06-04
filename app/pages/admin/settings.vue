<template><section><h1 class="text-2xl font-bold text-slate-950">Admin Settings</h1><AppEmptyState class="mt-6" title="Admin settings" description="Configure roles, security, content, integrations, and operations." /></section></template>
<script setup lang="ts">definePageMeta({ layout: 'admin', middleware: 'admin' }); useSeo('Admin Settings', 'Admin settings.')
</script>
