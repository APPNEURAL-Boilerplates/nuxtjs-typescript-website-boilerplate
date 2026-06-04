<template><div><h1 class="text-2xl font-bold text-slate-950">Forgot Password</h1><p class="mt-2 text-sm text-slate-600">Request a secure password reset link.</p><div class="mt-6"><ForgotPasswordForm /></div></div></template>
<script setup lang="ts">definePageMeta({ layout: 'auth', middleware: 'guest' }); useSeo('Forgot Password', 'Forgot password.')
</script>
