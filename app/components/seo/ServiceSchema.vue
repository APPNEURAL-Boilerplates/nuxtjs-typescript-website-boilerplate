<script setup lang="ts">
import { serviceSchema } from '~/utils/schema'

const route = useRoute()
const { brand, marketingSEO } = useBrandDNA()
const url = computed(() => new URL(route.path, marketingSEO.value.seoDefaults.canonicalBaseUrl).toString())

useSchema(() => serviceSchema(brand.value, url.value))
</script>

<template>
  <span class="hidden" aria-hidden="true" />
</template>
