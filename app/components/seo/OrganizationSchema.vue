<script setup lang="ts">
import { organizationSchema } from '~/utils/schema'

const { brand } = useBrandDNA()
useSchema(() => organizationSchema(brand.value))
</script>

<template>
  <span class="hidden" aria-hidden="true" />
</template>
