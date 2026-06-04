<template><div><h1 class="text-2xl font-bold text-slate-950">Single Sign-On</h1><p class="mt-2 text-sm text-slate-600">Enterprise SSO placeholder for SAML, OIDC, and identity provider flows.</p><AppButton class="mt-6" to="/dashboard">Continue with SSO</AppButton></div></template>
<script setup lang="ts">definePageMeta({ layout: 'auth', middleware: 'guest' }); useSeo('SSO', 'Single sign-on.')
</script>
