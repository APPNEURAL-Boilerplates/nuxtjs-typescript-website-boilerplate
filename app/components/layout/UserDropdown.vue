<template>
  <div class="rounded-none border border-slate-200 bg-white px-4 py-3 text-sm">
    <p class="font-semibold text-slate-950">{{ auth.user?.name || 'Demo User' }}</p>
    <p class="text-slate-500">{{ auth.user?.email || 'demo@example.com' }}</p>
  </div>
</template>

<script setup lang="ts">
const auth = useAuthStore()
</script>
