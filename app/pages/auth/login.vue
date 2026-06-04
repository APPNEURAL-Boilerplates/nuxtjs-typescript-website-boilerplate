<template><div><h1 class="text-2xl font-bold text-slate-950">Login</h1><p class="mt-2 text-sm text-slate-600">Access your dashboard and admin tools.</p><div class="mt-6"><LoginForm /></div></div></template>
<script setup lang="ts">definePageMeta({ layout: 'auth', middleware: 'guest' }); useSeo('Login', 'Login to your account.')
</script>
