<template>
  <div class="invisible absolute left-0 top-full w-[34rem] pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100">
    <div class="grid grid-cols-2 gap-2 border border-[var(--brand-border)] bg-[var(--brand-surface)] p-3 shadow-enterprise" :class="radiusClass">
      <NuxtLink v-for="child in items" :key="child.to" :to="child.to" class="rounded-none p-3 hover:bg-[var(--brand-background)]">
        <span class="text-sm font-semibold text-[var(--brand-text)]">{{ child.label }}</span>
        <span v-if="child.description" class="mt-1 block text-xs leading-5 text-[var(--brand-muted)]">{{ child.description }}</span>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { radiusClassMap } from '~/utils/brand'

defineProps<{ items: Array<{ label: string, to: string, description?: string }> }>()
const { layout } = useBrandDNA()
const radiusClass = computed(() => radiusClassMap[layout.value.cardRadius])
</script>
