export type BrandKey = 'default' | 'smartlyup' | 'techlyup' | 'appneural'

export type SearchIntent = 'informational' | 'commercial' | 'transactional' | 'navigational'

export type SchemaType =
  | 'Organization'
  | 'WebSite'
  | 'Product'
  | 'Service'
  | 'FAQPage'
  | 'Article'
  | 'BreadcrumbList'
  | 'LocalBusiness'
  | 'SoftwareApplication'

export interface MarketingSEODNA {
  positioning: {
    category: string
    audience: string[]
    primaryProblem: string
    uniqueValueProposition: string
    differentiation: string[]
    competitors: string[]
    trustFactors: string[]
  }

  keywords: {
    primary: string[]
    secondary: string[]
    longTail: string[]
    local: string[]
    branded: string[]
    competitorComparison: string[]
  }

  contentStrategy: {
    pillarPages: Array<{
      title: string
      slug: string
      targetKeyword: string
      searchIntent: SearchIntent
      description: string
    }>

    landingPages: Array<{
      title: string
      slug: string
      targetKeyword: string
      audience: string
      cta: string
    }>

    blogClusters: Array<{
      topic: string
      pillarPage: string
      articles: Array<{
        title: string
        slug: string
        targetKeyword: string
      }>
    }>

    comparisonPages: Array<{
      title: string
      slug: string
      competitors: string[]
      targetKeyword: string
    }>

    useCasePages: Array<{
      title: string
      slug: string
      targetKeyword: string
      industry?: string
    }>
  }

  conversion: {
    primaryCTA: string
    secondaryCTA: string
    leadMagnets: string[]
    forms: {
      demo: boolean
      contact: boolean
      newsletter: boolean
      waitlist: boolean
      consultation: boolean
    }
    trustSections: string[]
    socialProofSections: string[]
    urgencyBlocks: string[]
  }

  seoDefaults: {
    titleTemplate: string
    metaDescriptionPattern: string
    ogImagePattern: string
    canonicalBaseUrl: string
    robots: 'index,follow' | 'noindex,nofollow'
    defaultSchemaTypes: SchemaType[]
  }

  performance: {
    targetLighthouseScore: 95
    imageOptimization: true
    lazyLoading: true
    fontOptimization: true
    criticalCSS: true
    preconnectDomains: string[]
  }

  analytics: {
    googleAnalytics: boolean
    googleTagManager: boolean
    metaPixel: boolean
    linkedinInsight: boolean
    clarity: boolean
    hotjar: boolean
    conversionEvents: string[]
  }
}

export interface BrandDNA {
  identity: {
    name: string
    tagline: string
    description: string
    logo: {
      light: string
      dark: string
      icon: string
    }
    url: string
    email: string
    social: {
      linkedin?: string
      twitter?: string
      instagram?: string
      youtube?: string
      github?: string
    }
  }

  colors: {
    primary: string
    secondary: string
    accent: string
    background: string
    surface: string
    text: string
    muted: string
    border: string
    success: string
    warning: string
    error: string
    gradient: {
      from: string
      via?: string
      to: string
    }
  }

  typography: {
    headingFont: string
    bodyFont: string
    headingWeight: string
    bodyWeight: string
    headingTracking: string
    bodyTracking: string
  }

  layout: {
    headerVariant: 'minimal' | 'centered' | 'enterprise' | 'transparent' | 'sidebar'
    footerVariant: 'simple' | 'multiColumn' | 'enterprise' | 'minimal'
    heroVariant: 'centered' | 'split' | 'mediaRight' | 'gradient' | 'enterprise'
    container: 'narrow' | 'default' | 'wide' | 'full'
    sectionSpacing: 'compact' | 'normal' | 'relaxed'
    cardRadius: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
    buttonRadius: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'
  }

  components: {
    buttonVariant: 'solid' | 'gradient' | 'outline' | 'soft' | 'premium'
    cardVariant: 'flat' | 'bordered' | 'shadow' | 'glass' | 'premium'
    badgeVariant: 'solid' | 'soft' | 'outline'
    sectionVariant: 'plain' | 'muted' | 'gradient' | 'dark'
  }

  content: {
    tone: 'professional' | 'friendly' | 'premium' | 'startup' | 'enterprise' | 'educational' | 'technical' | 'minimal'
    primaryCTA: string
    secondaryCTA: string
  }

  seo: {
    title: string
    titleTemplate: string
    description: string
    keywords: string[]
    ogImage: string
  }

  navigation: {
    header: Array<{
      label: string
      to: string
      children?: Array<{
        label: string
        to: string
        description?: string
      }>
    }>
    cta: {
      label: string
      to: string
    }
  }

  footer: {
    columns: Array<{
      title: string
      links: Array<{
        label: string
        to: string
      }>
    }>
  }

  marketingSEO: MarketingSEODNA
}
