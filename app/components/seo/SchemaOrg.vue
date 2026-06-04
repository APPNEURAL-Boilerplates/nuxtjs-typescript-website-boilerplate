<script setup lang="ts">
import type { SchemaNode } from '~/utils/schema'

const props = defineProps<{
  nodes: SchemaNode | SchemaNode[]
}>()

useSchema(() => props.nodes)
</script>

<template>
  <span class="hidden" aria-hidden="true" />
</template>
