<template>
  <div class="fixed bottom-4 right-4 z-50 space-y-3">
    <div v-for="toast in ui.toasts" :key="toast.id" class="rounded-none bg-slate-950 px-4 py-3 text-sm font-medium text-white shadow-enterprise">
      {{ toast.message }}
    </div>
  </div>
</template>

<script setup lang="ts">
const ui = useUiStore()
</script>
