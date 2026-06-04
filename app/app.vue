<template>
  <BrandThemeProvider>
    <NuxtLoadingIndicator color="var(--brand-primary)" />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    <AppToast />
  </BrandThemeProvider>
</template>

<script setup lang="ts">
const { brand } = useBrandDNA()
const { buildPageSeo } = useMarketingSEO()
const homeSeo = computed(() => buildPageSeo(brand.value.seo.title, brand.value.seo.description, '/'))

useHead({
  titleTemplate: (title) => title ? brand.value.marketingSEO.seoDefaults.titleTemplate.replace('%s', title) : brand.value.seo.title,
  link: computed(() => [
    { rel: 'canonical', href: homeSeo.value.canonical },
    ...brand.value.marketingSEO.performance.preconnectDomains.map((href) => ({ rel: 'preconnect', href }))
  ]),
  meta: [
    { name: 'description', content: brand.value.seo.description },
    { name: 'keywords', content: homeSeo.value.keywords },
    { name: 'robots', content: brand.value.marketingSEO.seoDefaults.robots },
    { property: 'og:title', content: brand.value.seo.title },
    { property: 'og:description', content: brand.value.seo.description },
    { property: 'og:image', content: brand.value.marketingSEO.seoDefaults.ogImagePattern },
    { name: 'twitter:card', content: 'summary_large_image' }
  ]
})

</script>
