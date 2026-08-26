<template>
  <label class="block">
    <span v-if="label" class="mb-2 block text-sm font-medium text-slate-700">{{ label }}</span>
    <select
      :value="modelValue"
      class="focus-ring w-full border border-[var(--brand-border)] bg-[var(--brand-surface)] px-4 py-3 text-sm text-[var(--brand-text)]"
      :class="radiusClass"
      @change="$emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
    >
      <option v-for="option in options" :key="option.value" :value="option.value">{{ option.label }}</option>
    </select>
  </label>
</template>

<script setup lang="ts">
defineProps<{ label?: string, modelValue?: string, options: Array<{ label: string, value: string }> }>()
defineEmits<{ 'update:modelValue': [value: string] }>()
const { layout } = useBrandDNA()
const radiusClass = computed(() => ({
  none: 'rounded-none',
  sm: 'rounded-none',
  md: 'rounded-none',
  lg: 'rounded-none',
  xl: 'rounded-none',
  '2xl': 'rounded-none',
  full: 'rounded-none'
}[layout.value.buttonRadius]))
</script>
