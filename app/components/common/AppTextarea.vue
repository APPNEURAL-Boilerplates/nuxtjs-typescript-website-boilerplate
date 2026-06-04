<template>
  <label class="block">
    <span v-if="label" class="mb-2 block text-sm font-medium text-slate-700">{{ label }}</span>
    <textarea
      v-bind="$attrs"
      :value="modelValue"
      class="focus-ring min-h-32 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400"
      @input="$emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
    />
  </label>
</template>

<script setup lang="ts">
defineProps<{ label?: string, modelValue?: string }>()
defineEmits<{ 'update:modelValue': [value: string] }>()
</script>
