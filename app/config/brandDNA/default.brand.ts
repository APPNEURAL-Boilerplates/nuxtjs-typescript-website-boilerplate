import type { BrandDNA } from '~/types/brand'
import { createMarketingSEODNA } from './marketingSEO'

export const defaultBrand: BrandDNA = {
  identity: {
    name: 'BrandDNA Boilerplate',
    tagline: 'One Nuxt codebase. Infinite brand websites.',
    description: 'A BrandDNA-powered Nuxt boilerplate for SaaS, AI platforms, agencies, corporate sites, product launches, and learning brands.',
    logo: { light: '/images/logo-light.svg', dark: '/images/logo-dark.svg', icon: '/images/logo-icon.svg' },
    url: 'https://example.com',
    email: 'hello@example.com',
    social: { linkedin: 'https://linkedin.com/company/example', github: 'https://github.com/example' }
  },
  colors: {
    primary: '#2563eb',
    secondary: '#0f172a',
    accent: '#7c3aed',
    background: '#f8fafc',
    surface: '#ffffff',
    text: '#0f172a',
    muted: '#64748b',
    border: '#e2e8f0',
    success: '#16a34a',
    warning: '#d97706',
    error: '#dc2626',
    gradient: { from: '#080b18', via: '#1d4ed8', to: '#7c3aed' }
  },
  typography: {
    headingFont: 'Inter, ui-sans-serif, system-ui, sans-serif',
    bodyFont: 'Inter, ui-sans-serif, system-ui, sans-serif',
    headingWeight: '800',
    bodyWeight: '400',
    headingTracking: '0',
    bodyTracking: '0'
  },
  layout: {
    headerVariant: 'enterprise',
    footerVariant: 'multiColumn',
    heroVariant: 'enterprise',
    container: 'wide',
    sectionSpacing: 'relaxed',
    cardRadius: 'none',
    buttonRadius: 'none'
  },
  components: {
    buttonVariant: 'solid',
    cardVariant: 'bordered',
    badgeVariant: 'soft',
    sectionVariant: 'plain'
  },
  content: {
    tone: 'enterprise',
    primaryCTA: 'Request demo',
    secondaryCTA: 'Explore platform'
  },
  seo: {
    title: 'BrandDNA Nuxt Boilerplate',
    titleTemplate: '%s | BrandDNA Boilerplate',
    description: 'Build brand-customized Nuxt websites by editing one BrandDNA configuration.',
    keywords: ['nuxt boilerplate', 'brand dna', 'typescript', 'tailwind', 'pinia'],
    ogImage: '/images/og-default.png'
  },
  navigation: {
    header: [
      { label: 'Platform', to: '/platform', children: [
        { label: 'Overview', to: '/platform/overview', description: 'Brand-driven website architecture.' },
        { label: 'Features', to: '/platform/features', description: 'Reusable sections and components.' },
        { label: 'Developers', to: '/platform/developers', description: 'Typed configuration and APIs.' }
      ] },
      { label: 'Products', to: '/products' },
      { label: 'Solutions', to: '/solutions' },
      { label: 'Pricing', to: '/pricing' },
      { label: 'Resources', to: '/resources' }
    ],
    cta: { label: 'Get started', to: '/get-started' }
  },
  footer: {
    columns: [
      { title: 'Company', links: [{ label: 'About', to: '/about' }, { label: 'Contact', to: '/contact' }, { label: 'Careers', to: '/careers' }] },
      { title: 'Platform', links: [{ label: 'Products', to: '/products' }, { label: 'Solutions', to: '/solutions' }, { label: 'Security', to: '/security' }] },
      { title: 'Resources', links: [{ label: 'Blog', to: '/blog' }, { label: 'Docs', to: '/docs' }, { label: 'Help Center', to: '/help-center' }] },
      { title: 'Legal', links: [{ label: 'Privacy', to: '/privacy-policy' }, { label: 'Terms', to: '/terms-and-conditions' }, { label: 'Cookies', to: '/cookie-policy' }] }
    ]
  },
  marketingSEO: createMarketingSEODNA({
    brandName: 'BrandDNA Boilerplate',
    category: 'Brand website boilerplate',
    audience: ['SaaS founders', 'AI platform teams', 'agencies', 'enterprise marketing teams'],
    primaryProblem: 'Teams rebuild design, SEO, conversion, and content systems for every new brand website.',
    uniqueValueProposition: 'Launch a premium, SEO-ready, conversion-focused brand website by changing one BrandDNA file.',
    differentiation: ['centralized brand config', 'SEO and conversion DNA', 'typed Nuxt architecture', 'multi-brand examples'],
    competitors: ['generic Nuxt starter', 'landing page template', 'website builder'],
    trustFactors: ['TypeScript-first architecture', 'Nuxt production build', 'schema-ready SEO helpers', 'conversion-ready routes'],
    primaryKeywords: ['nuxt website boilerplate', 'typescript website boilerplate', 'brand website boilerplate'],
    secondaryKeywords: ['seo ready nuxt template', 'saas website boilerplate', 'multi brand website system'],
    longTailKeywords: ['how to build a brand website with nuxt', 'best nuxt boilerplate for saas website', 'seo ready nuxt typescript starter'],
    localKeywords: ['nuxt website boilerplate india', 'saas website template india'],
    pillarBase: 'platform',
    primaryCTA: 'Get started',
    secondaryCTA: 'Explore platform',
    leadMagnets: ['SEO launch checklist', 'BrandDNA worksheet', 'conversion page checklist'],
    schemaTypes: ['Organization', 'WebSite', 'SoftwareApplication', 'Service', 'FAQPage', 'BreadcrumbList'],
    canonicalBaseUrl: 'https://example.com',
    preconnectDomains: ['https://fonts.gstatic.com', 'https://www.googletagmanager.com']
  })
}
