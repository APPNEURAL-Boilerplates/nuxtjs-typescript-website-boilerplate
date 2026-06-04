<template><section><h1 class="text-2xl font-bold text-slate-950">Profile</h1><div class="mt-6 max-w-xl"><UserDropdown /></div></section></template>
<script setup lang="ts">definePageMeta({ layout: 'dashboard', middleware: 'auth' }); useSeo('Profile', 'User profile.')
</script>
