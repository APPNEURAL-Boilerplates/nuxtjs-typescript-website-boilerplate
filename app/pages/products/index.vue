<template>
  <PageScaffold title="Products" description="Explore product modules for AI operations, automation, and customer intelligence.">
    <AppSection><div class="grid gap-5 md:grid-cols-3"><AppCard v-for="product in products" :key="product.slug"><h2 class="text-lg font-semibold">{{ product.title }}</h2><p class="mt-2 text-sm text-slate-600">{{ product.description }}</p><AppButton class="mt-5" :to="`/products/${product.slug}`">View product</AppButton></AppCard></div></AppSection>
  </PageScaffold>
</template>
<script setup lang="ts">import { products } from '~/utils/constants'; useSeo('Products', 'Product modules for enterprise platforms.')
</script>
