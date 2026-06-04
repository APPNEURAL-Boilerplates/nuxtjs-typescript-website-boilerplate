<template>
  <component
    :is="to ? NuxtLink : 'button'"
    :to="to"
    :type="to ? undefined : type"
    :disabled="disabled || loading"
    class="focus-ring inline-flex items-center justify-center gap-2 font-semibold transition disabled:cursor-not-allowed disabled:opacity-60"
    :class="[brandDNA.getButtonClass(variant), sizeClass]"
  >
    <AppLoader v-if="loading" size="sm" />
    <span v-else-if="icon" aria-hidden="true">{{ icon }}</span>
    <slot />
  </component>
</template>

<script setup lang="ts">
import { NuxtLink } from '#components'

const props = withDefaults(defineProps<{
  to?: string
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  icon?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  loading?: boolean
}>(), {
  variant: 'primary',
  size: 'md',
  type: 'button'
})

const brandDNA = useBrandDNA()
const sizeClass = computed(() => ({
  'min-h-9 px-3 py-2 text-xs': props.size === 'sm',
  'min-h-11 px-5 py-2.5 text-sm': props.size === 'md',
  'min-h-12 px-6 py-3 text-base': props.size === 'lg'
}))
</script>
