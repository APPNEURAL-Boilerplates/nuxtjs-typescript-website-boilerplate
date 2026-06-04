import type { BrandDNA, MarketingSEODNA } from '~/types/brand'
import {
  localBusinessSchema,
  organizationSchema,
  productSchema,
  schemaGraph,
  serviceSchema,
  softwareApplicationSchema,
  websiteSchema
} from './schema'

export function buildSeo(title: string, description: string, options: { canonical?: string, image?: string } = {}) {
  return {
    title,
    meta: [
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: options.canonical },
      { property: 'og:image', content: options.image },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: options.image }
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
    graph.push(organizationSchema(brand))
  }

  if (schemaTypes.includes('WebSite')) {
    graph.push(websiteSchema(brand))
  }

  if (schemaTypes.includes('Product')) {
    graph.push(productSchema(brand, canonicalUrl))
  }

  if (schemaTypes.includes('Service')) {
    graph.push(serviceSchema(brand, canonicalUrl))
  }

  if (schemaTypes.includes('SoftwareApplication')) {
    graph.push(softwareApplicationSchema(brand, canonicalUrl))
  }

  if (schemaTypes.includes('LocalBusiness')) {
    graph.push(localBusinessSchema(brand))
  }

  return schemaGraph(graph)
}
