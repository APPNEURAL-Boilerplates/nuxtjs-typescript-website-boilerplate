<template>
  <div>
    <div class="flex flex-wrap gap-2 border-b border-slate-200">
      <button
        v-for="tab in tabs"
        :key="tab.value"
        class="focus-ring rounded-none px-4 py-3 text-sm font-semibold"
        :class="modelValue === tab.value ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-100'"
        @click="$emit('update:modelValue', tab.value)"
      >
        {{ tab.label }}
      </button>
    </div>
    <div class="pt-6"><slot /></div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ tabs: Array<{ label: string, value: string }>, modelValue: string }>()
defineEmits<{ 'update:modelValue': [value: string] }>()
</script>
