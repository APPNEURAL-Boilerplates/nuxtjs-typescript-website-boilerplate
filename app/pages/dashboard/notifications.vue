<template><section><h1 class="text-2xl font-bold text-slate-950">Notifications</h1><div class="mt-6 space-y-3"><AppCard v-for="item in notifications.notifications" :key="item.id">{{ item.title }}</AppCard></div></section></template>
<script setup lang="ts">definePageMeta({ layout: 'dashboard', middleware: 'auth' }); const notifications = useNotificationStore(); useSeo('Notifications', 'Notifications.')
</script>
