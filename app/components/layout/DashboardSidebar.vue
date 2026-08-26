<template>
  <AppSidebar>
    <h2 class="px-3 text-sm font-bold uppercase tracking-normal text-slate-500">Dashboard</h2>
    <nav class="mt-4 space-y-1">
      <NuxtLink v-for="item in items" :key="item.to" :to="item.to" class="block rounded-none px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">{{ item.label }}</NuxtLink>
    </nav>
  </AppSidebar>
</template>

<script setup lang="ts">
const items = [
  { label: 'Overview', to: '/dashboard' },
  { label: 'Profile', to: '/dashboard/profile' },
  { label: 'Settings', to: '/dashboard/settings' },
  { label: 'Billing', to: '/dashboard/billing' },
  { label: 'Subscriptions', to: '/dashboard/subscriptions' },
  { label: 'Usage', to: '/dashboard/usage' },
  { label: 'Support', to: '/dashboard/support' },
  { label: 'Notifications', to: '/dashboard/notifications' }
]
</script>
