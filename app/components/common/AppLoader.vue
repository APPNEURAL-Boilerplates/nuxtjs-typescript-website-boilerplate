<template>
  <span class="inline-block animate-spin rounded-none border-2 border-current border-r-transparent" :class="size === 'sm' ? 'size-4' : 'size-8'" />
</template>

<script setup lang="ts">
withDefaults(defineProps<{ size?: 'sm' | 'md' }>(), { size: 'md' })
</script>
