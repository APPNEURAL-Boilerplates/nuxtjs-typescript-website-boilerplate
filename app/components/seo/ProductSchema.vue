<script setup lang="ts">
import { productSchema } from '~/utils/schema'

const route = useRoute()
const { brand, marketingSEO } = useBrandDNA()
const url = computed(() => new URL(route.path, marketingSEO.value.seoDefaults.canonicalBaseUrl).toString())

useSchema(() => productSchema(brand.value, url.value))
</script>

<template>
  <span class="hidden" aria-hidden="true" />
</template>
