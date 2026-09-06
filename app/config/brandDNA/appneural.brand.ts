import type { BrandDNA } from '~/types/brand'
import { createMarketingSEODNA } from './marketingSEO'

export const appneuralBrand: BrandDNA = {
  identity: {
    name: 'APPNEURAL',
    tagline: 'AI-native product studio for enterprise systems.',
    description: 'A premium technology ecosystem for agentic AI platforms, microservices, automation systems, and digital products.',
    logo: { light: '/images/appneural-light.svg', dark: '/images/appneural-dark.svg', icon: '/images/appneural-icon.svg' },
    url: 'https://appneural.com',
    email: 'studio@appneural.com',
    social: { linkedin: 'https://linkedin.com/company/appneural', twitter: 'https://twitter.com/appneural', github: 'https://github.com/appneural' }
  },
  colors: {
    primary: '#6366f1',
    secondary: '#020617',
    accent: '#14b8a6',
    background: '#f8fafc',
    surface: '#ffffff',
    text: '#0f172a',
    muted: '#64748b',
    border: '#dbe3ef',
    success: '#059669',
    warning: '#d97706',
    error: '#dc2626',
    gradient: { from: '#020617', via: '#3730a3', to: '#14b8a6' }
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
    headerVariant: 'transparent',
    footerVariant: 'enterprise',
    heroVariant: 'enterprise',
    container: 'wide',
    sectionSpacing: 'relaxed',
    cardRadius: 'none',
    buttonRadius: 'none'
  },
  components: {
    buttonVariant: 'premium',
    cardVariant: 'premium',
    badgeVariant: 'soft',
    sectionVariant: 'dark'
  },
  content: {
    tone: 'premium',
    primaryCTA: 'Build with APPNEURAL',
    secondaryCTA: 'Explore AI systems'
  },
  seo: {
    title: 'APPNEURAL',
    titleTemplate: '%s | APPNEURAL',
    description: 'AI-native product studio for enterprise agentic platforms, automation, microservices, and digital products.',
    keywords: ['agentic AI', 'AI product studio', 'microservices', 'automation', 'enterprise AI'],
    ogImage: '/images/og-appneural.png'
  },
  navigation: {
    header: [
      { label: 'AI Platforms', to: '/platform', children: [
        { label: 'Enterprise AI', to: '/platform/enterprise', description: 'Agentic systems for complex organizations.' },
        { label: 'Automation', to: '/solutions/ai-automation', description: 'Workflow intelligence and digital execution.' },
        { label: 'Developers', to: '/platform/developers', description: 'APIs, microservices, and product architecture.' }
      ] },
      { label: 'Products', to: '/products' },
      { label: 'Industries', to: '/industries' },
      { label: 'Security', to: '/security' },
      { label: 'Contact', to: '/contact' }
    ],
    cta: { label: 'Request strategy call', to: '/book-a-call' }
  },
  footer: {
    columns: [
      { title: 'Studio', links: [{ label: 'About', to: '/about' }, { label: 'Products', to: '/products' }, { label: 'Partners', to: '/partners' }] },
      { title: 'AI Systems', links: [{ label: 'Platform', to: '/platform' }, { label: 'Automation', to: '/solutions/ai-automation' }, { label: 'Security', to: '/security' }] },
      { title: 'Resources', links: [{ label: 'Blog', to: '/blog' }, { label: 'Case Studies', to: '/case-studies' }, { label: 'Docs', to: '/docs' }] },
      { title: 'Legal', links: [{ label: 'Privacy', to: '/privacy-policy' }, { label: 'Terms', to: '/terms-and-conditions' }] }
    ]
  },
  marketingSEO: createMarketingSEODNA({
    brandName: 'APPNEURAL',
    category: 'AI-native product studio',
    audience: ['enterprise leaders', 'AI product teams', 'startup founders', 'platform engineering teams'],
    primaryProblem: 'Enterprises need reliable AI-native products, agentic platforms, microservices, and automation systems without fragmented delivery.',
    uniqueValueProposition: 'APPNEURAL designs and builds premium agentic AI platforms, automation systems, microservices, and digital products.',
    differentiation: ['agentic AI product studio', 'microservices architecture', 'enterprise automation', 'premium technology ecosystem', 'AI-native delivery'],
    competitors: ['traditional software agency', 'AI consulting firm', 'low-code automation platform'],
    trustFactors: ['enterprise architecture mindset', 'AI-native engineering', 'security-first delivery', 'microservices expertise'],
    primaryKeywords: ['AI product studio', 'agentic AI platform builder', 'enterprise AI automation'],
    secondaryKeywords: ['AI native product development', 'microservices product studio', 'enterprise automation systems'],
    longTailKeywords: ['best AI product studio for enterprise platforms', 'agentic AI platform development company', 'build enterprise automation systems with AI'],
    localKeywords: ['AI product studio india', 'enterprise AI automation company india'],
    pillarBase: 'ai-platform',
    primaryCTA: 'Build with APPNEURAL',
    secondaryCTA: 'Explore AI systems',
    leadMagnets: ['agentic AI readiness checklist', 'enterprise automation blueprint', 'AI product architecture guide'],
    schemaTypes: ['Organization', 'WebSite', 'SoftwareApplication', 'Service', 'Product', 'FAQPage', 'BreadcrumbList'],
    canonicalBaseUrl: 'https://appneural.com',
    preconnectDomains: ['https://fonts.gstatic.com', 'https://www.googletagmanager.com']
  })
}
