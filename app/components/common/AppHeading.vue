<template>
  <div :class="center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'">
    <AppBadge v-if="eyebrow" class="mb-4">{{ eyebrow }}</AppBadge>
    <component :is="level" class="text-3xl font-bold tracking-normal text-slate-950 sm:text-4xl" :class="dark ? 'text-white' : ''">
      {{ title }}
    </component>
    <p v-if="description" class="mt-4 text-base leading-7" :class="dark ? 'text-slate-300' : 'text-slate-600'">
      {{ description }}
    </p>
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ eyebrow?: string, title: string, description?: string, center?: boolean, dark?: boolean, level?: 'h1' | 'h2' | 'h3' }>(), {
  center: false,
  dark: false,
  level: 'h2'
})
</script>
