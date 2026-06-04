<template>
  <label class="block">
    <span v-if="label" class="mb-2 block text-sm font-medium text-slate-700">{{ label }}</span>
    <select
      :value="modelValue"
      class="focus-ring w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900"
      @change="$emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
    >
      <option v-for="option in options" :key="option.value" :value="option.value">{{ option.label }}</option>
    </select>
  </label>
</template>

<script setup lang="ts">
defineProps<{ label?: string, modelValue?: string, options: Array<{ label: string, value: string }> }>()
defineEmits<{ 'update:modelValue': [value: string] }>()
</script>
