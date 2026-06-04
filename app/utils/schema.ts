import type { BrandDNA } from '~/types/brand'

export type SchemaNode = Record<string, unknown>

export function organizationSchema(brand: BrandDNA): SchemaNode {
  return {
    '@type': 'Organization',
    '@id': `${brand.identity.url}/#organization`,
    name: brand.identity.name,
    url: brand.identity.url,
    logo: brand.identity.logo.icon,
    description: brand.identity.description,
    email: brand.identity.email,
    sameAs: Object.values(brand.identity.social).filter(Boolean)
  }
}

export function websiteSchema(brand: BrandDNA): SchemaNode {
  return {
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
  }
}

export function breadcrumbSchema(items: Array<{ label: string, to: string }>, baseUrl: string): SchemaNode {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: new URL(item.to, baseUrl).toString()
    }))
  }
}

export function faqSchema(items: Array<{ question: string, answer: string }>): SchemaNode {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer
      }
    }))
  }
}

export function articleSchema(input: { title: string, description: string, url: string, brand: BrandDNA, author?: string, datePublished?: string }): SchemaNode {
  return {
    '@type': 'Article',
    headline: input.title,
    description: input.description,
    url: input.url,
    author: { '@type': 'Person', name: input.author || `${input.brand.identity.name} Editorial Team` },
    publisher: { '@id': `${input.brand.identity.url}/#organization` },
    datePublished: input.datePublished
  }
}

export function productSchema(brand: BrandDNA, url: string): SchemaNode {
  return {
    '@type': 'Product',
    name: brand.identity.name,
    description: brand.marketingSEO.positioning.uniqueValueProposition,
    brand: { '@type': 'Brand', name: brand.identity.name },
    url
  }
}

export function serviceSchema(brand: BrandDNA, url: string): SchemaNode {
  return {
    '@type': 'Service',
    '@id': `${url}#service`,
    name: brand.marketingSEO.positioning.category,
    description: brand.marketingSEO.positioning.uniqueValueProposition,
    provider: { '@id': `${brand.identity.url}/#organization` },
    audience: brand.marketingSEO.positioning.audience.map((audience) => ({ '@type': 'Audience', audienceType: audience }))
  }
}

export function softwareApplicationSchema(brand: BrandDNA, url: string): SchemaNode {
  return {
    '@type': 'SoftwareApplication',
    '@id': `${url}#software`,
    name: brand.identity.name,
    applicationCategory: brand.marketingSEO.positioning.category,
    operatingSystem: 'Web',
    description: brand.identity.description
  }
}

export function localBusinessSchema(brand: BrandDNA): SchemaNode {
  return {
    '@type': 'LocalBusiness',
    name: brand.identity.name,
    url: brand.identity.url,
    email: brand.identity.email,
    description: brand.identity.description
  }
}

export function schemaGraph(nodes: SchemaNode[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes.filter(Boolean)
  }
}
