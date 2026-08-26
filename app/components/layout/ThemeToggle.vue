<template>
  <button class="focus-ring rounded-none border border-slate-200 p-2 text-sm font-semibold text-slate-700 hover:bg-slate-100" title="Toggle theme" @click="ui.toggleTheme">
    {{ ui.theme === 'light' ? 'Light' : 'Dark' }}
  </button>
</template>

<script setup lang="ts">
const ui = useUiStore()
</script>
