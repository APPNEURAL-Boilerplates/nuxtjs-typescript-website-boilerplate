import { buildSeo } from '~/utils/seo'

export function useSeo(title: string, description: string) {
  const { brand } = useBrandDNA()
  const { buildPageSeo } = useMarketingSEO()
  const route = useRoute()
  const marketingPageSeo = buildPageSeo(title, description, route.path)
  const schema = JSON.stringify(marketingPageSeo.schema)
  const isPrivateRoute = route.path.startsWith('/admin') || route.path.startsWith('/dashboard') || route.path.startsWith('/auth')
  const robots = isPrivateRoute ? 'noindex,nofollow' : marketingPageSeo.robots
  const baseSeo = buildSeo(title, description, {
    canonical: marketingPageSeo.canonical,
    image: brand.value.marketingSEO.seoDefaults.ogImagePattern
  })

  useHead({
    ...baseSeo,
    titleTemplate: (pageTitle) => pageTitle ? brand.value.marketingSEO.seoDefaults.titleTemplate.replace('%s', pageTitle) : brand.value.seo.title,
    link: [
      { rel: 'canonical', href: marketingPageSeo.canonical },
      ...brand.value.marketingSEO.performance.preconnectDomains.map((href) => ({ rel: 'preconnect', href }))
    ],
    meta: [
      ...baseSeo.meta,
      { name: 'keywords', content: marketingPageSeo.keywords },
      { name: 'robots', content: robots }
    ],
    script: [
      {
        type: 'application/ld+json',
        innerHTML: schema
      }
    ]
  })
}
