import type { MarketingSEODNA } from '~/types/brand'

export function slugifyKeyword(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export function titleFromSlug(value: string) {
  return value
    .split('-')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

export function uniqueKeywords(marketingSEO: MarketingSEODNA) {
  return Array.from(new Set([
    ...marketingSEO.keywords.primary,
    ...marketingSEO.keywords.secondary,
    ...marketingSEO.keywords.longTail,
    ...marketingSEO.keywords.local,
    ...marketingSEO.keywords.branded,
    ...marketingSEO.keywords.competitorComparison
  ]))
}

export function keywordForSlug(slug: string, marketingSEO: MarketingSEODNA) {
  const normalized = slugifyKeyword(slug)
  return uniqueKeywords(marketingSEO).find((keyword) => slugifyKeyword(keyword) === normalized) || titleFromSlug(normalized)
}

export function validateMetaTitle(title: string) {
  return {
    isValid: title.length >= 20 && title.length <= 60,
    length: title.length,
    recommendation: 'Keep meta titles between 20 and 60 characters for stronger SERP readability.'
  }
}

export function validateMetaDescription(description: string) {
  return {
    isValid: description.length >= 120 && description.length <= 160,
    length: description.length,
    recommendation: 'Keep meta descriptions between 120 and 160 characters with a clear benefit and CTA.'
  }
}
