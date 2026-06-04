import { buildMarketingSchema, buildMetaDescription } from '~/utils/seo'

export function useMarketingSEO() {
  const { brand, marketingSEO } = useBrandDNA()

  const primaryKeywords = computed(() => marketingSEO.value.keywords.primary)
  const allKeywords = computed(() => [
    ...marketingSEO.value.keywords.primary,
    ...marketingSEO.value.keywords.secondary,
    ...marketingSEO.value.keywords.longTail,
    ...marketingSEO.value.keywords.local,
    ...marketingSEO.value.keywords.branded
  ])
  const pillarPages = computed(() => marketingSEO.value.contentStrategy.pillarPages)
  const landingPages = computed(() => marketingSEO.value.contentStrategy.landingPages)
  const conversion = computed(() => marketingSEO.value.conversion)

  function buildPageSeo(title: string, description?: string, path = '/') {
    const canonical = new URL(path, marketingSEO.value.seoDefaults.canonicalBaseUrl).toString()
    return {
      title,
      description: description || buildMetaDescription(title, marketingSEO.value),
      canonical,
      robots: marketingSEO.value.seoDefaults.robots,
      keywords: allKeywords.value.join(', '),
      schema: buildMarketingSchema(brand.value, canonical)
    }
  }

  return {
    marketingSEO,
    primaryKeywords,
    allKeywords,
    pillarPages,
    landingPages,
    conversion,
    buildPageSeo
  }
}
