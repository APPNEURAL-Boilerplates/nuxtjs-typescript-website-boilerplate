<template><div><h1 class="text-2xl font-bold text-slate-950">Create Account</h1><p class="mt-2 text-sm text-slate-600">Create a workspace for your team.</p><div class="mt-6"><RegisterForm /></div></div></template>
<script setup lang="ts">definePageMeta({ layout: 'auth', middleware: 'guest' }); useSeo('Register', 'Create an account.')
</script>
