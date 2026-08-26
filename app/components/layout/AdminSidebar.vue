<template>
  <AppSidebar>
    <h2 class="px-3 text-sm font-bold uppercase tracking-normal text-slate-500">Admin</h2>
    <nav class="mt-4 space-y-1">
      <NuxtLink v-for="item in items" :key="item.to" :to="item.to" class="block rounded-none px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">{{ item.label }}</NuxtLink>
    </nav>
  </AppSidebar>
</template>

<script setup lang="ts">
const items = [
  { label: 'Overview', to: '/admin' },
  { label: 'Users', to: '/admin/users' },
  { label: 'Roles', to: '/admin/roles' },
  { label: 'Permissions', to: '/admin/permissions' },
  { label: 'Pages', to: '/admin/pages' },
  { label: 'Blogs', to: '/admin/blogs' },
  { label: 'Leads', to: '/admin/leads' },
  { label: 'Forms', to: '/admin/forms' },
  { label: 'Settings', to: '/admin/settings' },
  { label: 'Audit Logs', to: '/admin/audit-logs' }
]
</script>
