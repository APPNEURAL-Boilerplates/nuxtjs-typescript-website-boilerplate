<script setup lang="ts">
import { articleSchema } from '~/utils/schema'

const props = defineProps<{
  title: string
  description: string
  author?: string
  datePublished?: string
}>()

const route = useRoute()
const { brand, marketingSEO } = useBrandDNA()
const url = computed(() => new URL(route.path, marketingSEO.value.seoDefaults.canonicalBaseUrl).toString())

useSchema(() => articleSchema({
  title: props.title,
  description: props.description,
  url: url.value,
  brand: brand.value,
  author: props.author,
  datePublished: props.datePublished
}))
</script>

<template>
  <span class="hidden" aria-hidden="true" />
</template>
