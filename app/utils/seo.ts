import type { BrandDNA, MarketingSEODNA } from '~/types/brand'

export function buildSeo(title: string, description: string) {
  return {
    title,
    meta: [
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' }
    ]
  }
}

export function buildMetaDescription(title: string, marketingSEO: MarketingSEODNA) {
  return marketingSEO.seoDefaults.metaDescriptionPattern.replace('%s', title)
}

export function buildMarketingSchema(brand: BrandDNA, canonicalUrl: string) {
  const schemaTypes = brand.marketingSEO.seoDefaults.defaultSchemaTypes
  const graph = []

  if (schemaTypes.includes('Organization')) {
    graph.push({
      '@type': 'Organization',
      '@id': `${brand.identity.url}/#organization`,
      name: brand.identity.name,
      url: brand.identity.url,
      logo: brand.identity.logo.icon,
      description: brand.identity.description,
      email: brand.identity.email,
      sameAs: Object.values(brand.identity.social).filter(Boolean)
    })
  }

  if (schemaTypes.includes('WebSite')) {
    graph.push({
      '@type': 'WebSite',
      '@id': `${brand.identity.url}/#website`,
      url: brand.identity.url,
      name: brand.identity.name,
      description: brand.seo.description,
      publisher: { '@id': `${brand.identity.url}/#organization` },
      potentialAction: {
        '@type': 'SearchAction',
        target: `${brand.identity.url}/search?q={search_term_string}`,
        'query-input': 'required name=search_term_string'
      }
    })
  }

  if (schemaTypes.includes('Service')) {
    graph.push({
      '@type': 'Service',
      '@id': `${canonicalUrl}#service`,
      name: brand.marketingSEO.positioning.category,
      description: brand.marketingSEO.positioning.uniqueValueProposition,
      provider: { '@id': `${brand.identity.url}/#organization` },
      audience: brand.marketingSEO.positioning.audience.map((audience) => ({ '@type': 'Audience', audienceType: audience }))
    })
  }

  if (schemaTypes.includes('SoftwareApplication')) {
    graph.push({
      '@type': 'SoftwareApplication',
      '@id': `${canonicalUrl}#software`,
      name: brand.identity.name,
      applicationCategory: brand.marketingSEO.positioning.category,
      operatingSystem: 'Web',
      description: brand.identity.description
    })
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph
  }
}
