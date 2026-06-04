import type { BrandDNA, SearchIntent } from '~/types/brand'
import { keywordForSlug, slugifyKeyword, titleFromSlug } from './keywords'

export type AuthorityRouteFamily =
  | 'features'
  | 'use-cases'
  | 'compare'
  | 'alternatives'
  | 'best'
  | 'guides'
  | 'glossary'
  | 'faqs'
  | 'customers'
  | 'case-studies'
  | 'resources'
  | 'tools'
  | 'templates'
  | 'free-resources'
  | 'learn'

export interface AuthorityPage {
  title: string
  slug: string
  path: string
  description: string
  targetKeyword: string
  searchIntent: SearchIntent
  family: AuthorityRouteFamily
  cta: string
}

const familyLabels: Record<AuthorityRouteFamily, string> = {
  features: 'Features',
  'use-cases': 'Use Cases',
  compare: 'Compare',
  alternatives: 'Alternatives',
  best: 'Best',
  guides: 'Guides',
  glossary: 'Glossary',
  faqs: 'FAQs',
  customers: 'Customers',
  'case-studies': 'Case Studies',
  resources: 'Resources',
  tools: 'Tools',
  templates: 'Templates',
  'free-resources': 'Free Resources',
  learn: 'Learn'
}

export const authorityRouteFamilies = Object.keys(familyLabels) as AuthorityRouteFamily[]

export function getAuthorityHub(family: AuthorityRouteFamily, brand: BrandDNA) {
  const label = familyLabels[family]
  const category = brand.marketingSEO.positioning.category

  return {
    title: label,
    path: `/${family}`,
    description: `${label} for ${category.toLowerCase()} teams looking for stronger SEO, trust, conversion, and implementation clarity.`,
    eyebrow: 'MarketingSEO authority hub'
  }
}

export function getAuthorityPages(family: AuthorityRouteFamily, brand: BrandDNA): AuthorityPage[] {
  const marketingSEO = brand.marketingSEO
  const baseKeywords = [
    ...marketingSEO.keywords.primary,
    ...marketingSEO.keywords.secondary,
    ...marketingSEO.keywords.longTail
  ].slice(0, 8)

  const pages = baseKeywords.map((keyword) => buildAuthorityPage(family, keyword, brand))

  if (family === 'compare') {
    return marketingSEO.contentStrategy.comparisonPages.map((page) => ({
      title: page.title,
      slug: page.slug.split('/').filter(Boolean).pop() || slugifyKeyword(page.title),
      path: page.slug,
      description: `A practical comparison page for ${page.targetKeyword}, built around positioning, proof, objections, and buyer-fit decisions.`,
      targetKeyword: page.targetKeyword,
      searchIntent: 'commercial',
      family,
      cta: marketingSEO.conversion.primaryCTA
    }))
  }

  if (family === 'use-cases') {
    return marketingSEO.contentStrategy.useCasePages.map((page) => ({
      title: page.title,
      slug: page.slug.split('/').filter(Boolean).pop() || slugifyKeyword(page.title),
      path: page.slug,
      description: `Use-case page for ${page.targetKeyword} with direct-answer content, benefits, proof points, and conversion CTAs.`,
      targetKeyword: page.targetKeyword,
      searchIntent: 'commercial',
      family,
      cta: marketingSEO.conversion.primaryCTA
    }))
  }

  return pages
}

export function getAuthorityPage(family: AuthorityRouteFamily, slug: string, brand: BrandDNA) {
  return getAuthorityPages(family, brand).find((page) => page.slug === slug) || buildAuthorityPage(family, keywordForSlug(slug, brand.marketingSEO), brand)
}

export function getAllAuthorityPages(brand: BrandDNA) {
  return authorityRouteFamilies.flatMap((family) => getAuthorityPages(family, brand))
}

function buildAuthorityPage(family: AuthorityRouteFamily, keyword: string, brand: BrandDNA): AuthorityPage {
  const slug = slugifyKeyword(keyword)
  const titleKeyword = titleFromSlug(slug)
  const label = familyLabels[family]
  const intent: SearchIntent = family === 'glossary' || family === 'guides' || family === 'learn' ? 'informational' : 'commercial'

  return {
    title: `${titleKeyword} ${label}`,
    slug,
    path: `/${family}/${slug}`,
    description: `${label} page targeting ${keyword}, with keyword-aware headings, direct answers, internal links, proof sections, FAQs, and conversion CTAs.`,
    targetKeyword: keyword,
    searchIntent: intent,
    family,
    cta: brand.marketingSEO.conversion.primaryCTA
  }
}
