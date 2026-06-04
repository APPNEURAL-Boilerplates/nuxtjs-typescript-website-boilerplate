<template><PageScaffold :title="product?.title || titleCase(String(route.params.slug))" :description="product?.description || 'A product detail page for enterprise platform capabilities.'" /></template>
<script setup lang="ts">import { products } from '~/utils/constants'; import { titleCase } from '~/utils/formatters'; const route = useRoute(); const product = computed(() => products.find((item) => item.slug === route.params.slug)); useSeo(product.value?.title || 'Product', product.value?.description || 'Product detail.')
</script>
