<template><div><h1 class="text-2xl font-bold text-slate-950">Verify Email</h1><p class="mt-2 text-sm text-slate-600">Confirm your email address to activate your workspace.</p><AppButton class="mt-6" to="/dashboard">Continue</AppButton></div></template>
<script setup lang="ts">definePageMeta({ layout: 'auth' }); useSeo('Verify Email', 'Verify email.')
</script>
