<template><div><h1 class="text-2xl font-bold text-slate-950">Reset Password</h1><p class="mt-2 text-sm text-slate-600">Create a new password for your account.</p><div class="mt-6"><ResetPasswordForm /></div></div></template>
<script setup lang="ts">definePageMeta({ layout: 'auth', middleware: 'guest' }); useSeo('Reset Password', 'Reset password.')
</script>
