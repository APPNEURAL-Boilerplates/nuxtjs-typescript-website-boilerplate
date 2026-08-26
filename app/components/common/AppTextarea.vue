<template>
  <label class="block">
    <span v-if="label" class="mb-2 block text-sm font-medium text-slate-700">{{ label }}</span>
    <textarea
      v-bind="$attrs"
      :value="modelValue"
      class="focus-ring min-h-32 w-full border border-[var(--brand-border)] bg-[var(--brand-surface)] px-4 py-3 text-sm text-[var(--brand-text)] placeholder:text-[var(--brand-muted)]"
      :class="radiusClass"
      @input="$emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
    />
  </label>
</template>

<script setup lang="ts">
defineProps<{ label?: string, modelValue?: string }>()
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
}[layout.value.cardRadius]))
</script>
