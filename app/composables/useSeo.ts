import { buildSeo } from '~/utils/seo'

export function useSeo(title: string, description: string) {
  const { brand } = useBrandDNA()
  const { buildPageSeo } = useMarketingSEO()
  const route = useRoute()
  const marketingPageSeo = buildPageSeo(title, description, route.path)
  const schema = JSON.stringify(marketingPageSeo.schema)

  useHead({
    ...buildSeo(title, description),
    titleTemplate: (pageTitle) => pageTitle ? brand.value.marketingSEO.seoDefaults.titleTemplate.replace('%s', pageTitle) : brand.value.seo.title,
    link: [
      { rel: 'canonical', href: marketingPageSeo.canonical },
      ...brand.value.marketingSEO.performance.preconnectDomains.map((href) => ({ rel: 'preconnect', href }))
    ],
    meta: [
      ...buildSeo(title, description).meta,
      { name: 'keywords', content: marketingPageSeo.keywords },
      { name: 'robots', content: marketingPageSeo.robots },
      { property: 'og:image', content: brand.value.marketingSEO.seoDefaults.ogImagePattern },
      { property: 'og:url', content: marketingPageSeo.canonical }
    ],
    script: [
      {
        type: 'application/ld+json',
        innerHTML: schema
      }
    ]
  })
}
