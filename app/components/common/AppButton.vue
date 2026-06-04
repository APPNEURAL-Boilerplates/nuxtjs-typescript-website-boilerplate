<template>
  <component
    :is="to ? NuxtLink : 'button'"
    :to="to"
    :type="to ? undefined : type"
    :disabled="disabled || loading"
    class="focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60"
    :class="variantClass"
  >
    <AppLoader v-if="loading" size="sm" />
    <slot />
  </component>
</template>

<script setup lang="ts">
import { NuxtLink } from '#components'

const props = withDefaults(defineProps<{
  to?: string
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  loading?: boolean
}>(), {
  variant: 'primary',
  type: 'button'
})

const variantClass = computed(() => ({
  'bg-brand-600 text-white hover:bg-brand-700': props.variant === 'primary',
  'border border-slate-200 bg-white text-slate-900 hover:bg-slate-100': props.variant === 'secondary',
  'text-slate-700 hover:bg-slate-100': props.variant === 'ghost',
  'bg-red-600 text-white hover:bg-red-700': props.variant === 'danger'
}))
</script>
