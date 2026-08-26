<template>
  <Teleport to="body">
    <div v-if="open" class="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 p-4" @click.self="$emit('close')">
      <div class="w-full max-w-lg rounded-none bg-white p-6 shadow-enterprise">
        <div class="mb-4 flex items-center justify-between gap-4">
          <h2 class="text-lg font-semibold text-slate-950">{{ title }}</h2>
          <button class="focus-ring rounded-none p-2 text-slate-500 hover:bg-slate-100" @click="$emit('close')">x</button>
        </div>
        <slot />
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
defineProps<{ open: boolean, title: string }>()
defineEmits<{ close: [] }>()
</script>
