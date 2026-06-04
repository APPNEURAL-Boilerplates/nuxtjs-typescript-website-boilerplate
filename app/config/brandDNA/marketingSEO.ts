import type { MarketingSEODNA, SchemaType } from '~/types/brand'

type MarketingSEOInput = {
  brandName: string
  category: string
  audience: string[]
  primaryProblem: string
  uniqueValueProposition: string
  differentiation: string[]
  competitors: string[]
  trustFactors: string[]
  primaryKeywords: string[]
  secondaryKeywords: string[]
  longTailKeywords: string[]
  localKeywords?: string[]
  brandedKeywords?: string[]
  competitorComparisonKeywords?: string[]
  pillarBase: string
  primaryCTA: string
  secondaryCTA: string
  leadMagnets: string[]
  schemaTypes?: SchemaType[]
  canonicalBaseUrl: string
  preconnectDomains?: string[]
  conversionEvents?: string[]
}

export function createMarketingSEODNA(input: MarketingSEOInput): MarketingSEODNA {
  const primaryKeyword = input.primaryKeywords[0] || input.category
  const secondaryKeyword = input.secondaryKeywords[0] || primaryKeyword
  const primaryAudience = input.audience[0] || 'buyers'

  return {
    positioning: {
      category: input.category,
      audience: input.audience,
      primaryProblem: input.primaryProblem,
      uniqueValueProposition: input.uniqueValueProposition,
      differentiation: input.differentiation,
      competitors: input.competitors,
      trustFactors: input.trustFactors
    },
    keywords: {
      primary: input.primaryKeywords,
      secondary: input.secondaryKeywords,
      longTail: input.longTailKeywords,
      local: input.localKeywords || [],
      branded: input.brandedKeywords || [input.brandName, `${input.brandName} platform`, `${input.brandName} pricing`],
      competitorComparison: input.competitorComparisonKeywords || input.competitors.map((competitor) => `${input.brandName} vs ${competitor}`)
    },
    contentStrategy: {
      pillarPages: [
        {
          title: `${input.category} Guide`,
          slug: `/${input.pillarBase}`,
          targetKeyword: primaryKeyword,
          searchIntent: 'informational',
          description: `A comprehensive guide to ${primaryKeyword} for ${primaryAudience}.`
        },
        {
          title: `${input.category} Platform`,
          slug: `/${input.pillarBase}/platform`,
          targetKeyword: secondaryKeyword,
          searchIntent: 'commercial',
          description: `How ${input.brandName} helps teams evaluate, compare, and adopt ${input.category.toLowerCase()}.`
        }
      ],
      landingPages: [
        {
          title: `${input.category} for ${primaryAudience}`,
          slug: `/${input.pillarBase}/${slugify(primaryAudience)}`,
          targetKeyword: `${primaryKeyword} for ${primaryAudience.toLowerCase()}`,
          audience: primaryAudience,
          cta: input.primaryCTA
        },
        {
          title: `${input.category} Pricing`,
          slug: '/pricing',
          targetKeyword: `${primaryKeyword} pricing`,
          audience: input.audience.join(', '),
          cta: input.secondaryCTA
        }
      ],
      blogClusters: [
        {
          topic: primaryKeyword,
          pillarPage: `/${input.pillarBase}`,
          articles: input.longTailKeywords.slice(0, 5).map((keyword) => ({
            title: toTitle(keyword),
            slug: `/blog/${slugify(keyword)}`,
            targetKeyword: keyword
          }))
        }
      ],
      comparisonPages: input.competitors.map((competitor) => ({
        title: `${input.brandName} vs ${competitor}`,
        slug: `/compare/${slugify(input.brandName)}-vs-${slugify(competitor)}`,
        competitors: [competitor],
        targetKeyword: `${input.brandName} vs ${competitor}`
      })),
      useCasePages: input.secondaryKeywords.slice(0, 5).map((keyword) => ({
        title: toTitle(keyword),
        slug: `/use-cases/${slugify(keyword)}`,
        targetKeyword: keyword
      }))
    },
    conversion: {
      primaryCTA: input.primaryCTA,
      secondaryCTA: input.secondaryCTA,
      leadMagnets: input.leadMagnets,
      forms: {
        demo: true,
        contact: true,
        newsletter: true,
        waitlist: false,
        consultation: true
      },
      trustSections: ['customer logos', 'security proof', 'expert credentials', 'case studies'],
      socialProofSections: ['testimonials', 'usage metrics', 'results snapshots', 'industry validation'],
      urgencyBlocks: ['limited onboarding slots', 'pilot program availability', 'implementation timeline']
    },
    seoDefaults: {
      titleTemplate: `%s | ${input.brandName}`,
      metaDescriptionPattern: `%s - ${input.uniqueValueProposition}`,
      ogImagePattern: `/images/og-${slugify(input.brandName)}.png`,
      canonicalBaseUrl: input.canonicalBaseUrl,
      robots: 'index,follow',
      defaultSchemaTypes: input.schemaTypes || ['Organization', 'WebSite', 'Service', 'FAQPage', 'BreadcrumbList']
    },
    performance: {
      targetLighthouseScore: 95,
      imageOptimization: true,
      lazyLoading: true,
      fontOptimization: true,
      criticalCSS: true,
      preconnectDomains: input.preconnectDomains || []
    },
    analytics: {
      googleAnalytics: false,
      googleTagManager: false,
      metaPixel: false,
      linkedinInsight: false,
      clarity: false,
      hotjar: false,
      conversionEvents: input.conversionEvents || ['primary_cta_click', 'demo_submit', 'contact_submit', 'newsletter_signup']
    }
  }
}

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

function toTitle(value: string) {
  return value.split(/\s+/).map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
}
