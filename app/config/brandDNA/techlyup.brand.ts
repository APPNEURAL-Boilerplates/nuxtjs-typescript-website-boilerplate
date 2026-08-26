import type { BrandDNA } from '~/types/brand'
import { createMarketingSEODNA } from './marketingSEO'

export const techlyupBrand: BrandDNA = {
  identity: {
    name: 'TechlyUp',
    tagline: 'System. Strategy. AI.',
    description: 'A technical training platform for job-ready skills, industry-focused execution, AI-powered learning, and practical career growth.',
    logo: { light: '/images/techlyup-light.svg', dark: '/images/techlyup-dark.svg', icon: '/images/techlyup-icon.svg' },
    url: 'https://techlyup.com',
    email: 'learn@techlyup.com',
    social: { linkedin: 'https://linkedin.com/company/techlyup', youtube: 'https://youtube.com/@techlyup', github: 'https://github.com/techlyup' }
  },
  colors: {
    primary: '#0ea5e9',
    secondary: '#111827',
    accent: '#22c55e',
    background: '#f1f5f9',
    surface: '#ffffff',
    text: '#0f172a',
    muted: '#475569',
    border: '#cbd5e1',
    success: '#16a34a',
    warning: '#ca8a04',
    error: '#dc2626',
    gradient: { from: '#0f172a', via: '#0284c7', to: '#22c55e' }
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
    footerVariant: 'enterprise',
    heroVariant: 'split',
    container: 'wide',
    sectionSpacing: 'normal',
    cardRadius: 'none',
    buttonRadius: 'none'
  },
  components: {
    buttonVariant: 'solid',
    cardVariant: 'bordered',
    badgeVariant: 'outline',
    sectionVariant: 'plain'
  },
  content: {
    tone: 'technical',
    primaryCTA: 'Build skills',
    secondaryCTA: 'View training paths'
  },
  seo: {
    title: 'TechlyUp',
    titleTemplate: '%s | TechlyUp',
    description: 'Job-ready technical training powered by systems, strategy, AI, and practical execution.',
    keywords: ['technical training', 'AI training', 'job ready skills', 'career growth'],
    ogImage: '/images/og-techlyup.png'
  },
  navigation: {
    header: [
      { label: 'Training', to: '/products', children: [
        { label: 'AI Execution', to: '/solutions/ai-automation', description: 'Use AI to ship practical work.' },
        { label: 'Career Tracks', to: '/solutions/education', description: 'Structured paths for technical growth.' },
        { label: 'Enterprise Training', to: '/platform/enterprise', description: 'Upskill teams with measurable outcomes.' }
      ] },
      { label: 'Solutions', to: '/solutions' },
      { label: 'Industries', to: '/industries' },
      { label: 'Pricing', to: '/pricing' },
      { label: 'Resources', to: '/resources' }
    ],
    cta: { label: 'Start training', to: '/get-started' }
  },
  footer: {
    columns: [
      { title: 'Training', links: [{ label: 'Products', to: '/products' }, { label: 'Solutions', to: '/solutions' }, { label: 'Docs', to: '/docs' }] },
      { title: 'Careers', links: [{ label: 'Education', to: '/solutions/education' }, { label: 'AI Automation', to: '/solutions/ai-automation' }, { label: 'Events', to: '/events' }] },
      { title: 'Company', links: [{ label: 'About', to: '/about' }, { label: 'Contact', to: '/contact' }, { label: 'Partners', to: '/partners' }] },
      { title: 'Legal', links: [{ label: 'Privacy', to: '/privacy-policy' }, { label: 'Terms', to: '/terms-and-conditions' }] }
    ]
  },
  marketingSEO: createMarketingSEODNA({
    brandName: 'TechlyUp',
    category: 'Technical training and job-ready upskilling platform',
    audience: ['software developers', 'students', 'freshers', 'career switchers', 'working professionals', 'tech teams'],
    primaryProblem: 'Most learners study tools and courses but still do not become technically strong or job-ready.',
    uniqueValueProposition: 'TechlyUp makes people technically strong using System + Strategy + AI-based practical training.',
    differentiation: ['System + Strategy + AI learning model', 'Practical job-ready training', 'Industry-focused programs', 'AI-powered execution skills', 'Project-based technical growth'],
    competitors: ['Scaler', 'Coding Ninjas', 'Masai School', 'Udemy', 'Coursera', 'Simplilearn'],
    trustFactors: ['practical projects', 'industry mentors', 'AI-first training', 'system design thinking', 'career-focused learning'],
    primaryKeywords: ['technical training platform', 'job ready training platform', 'AI powered tech training', 'software development training'],
    secondaryKeywords: ['system design training', 'full stack developer training', 'AI for developers', 'technical skills platform', 'career focused tech training'],
    longTailKeywords: ['best technical training platform for software developers', 'job ready full stack developer training with AI', 'learn system design strategy and AI for career growth', 'technical training platform to become job ready'],
    localKeywords: ['technical training platform India', 'software developer training India', 'job ready tech training India'],
    brandedKeywords: ['TechlyUp', 'TechlyUp training platform', 'TechlyUp technical training'],
    competitorComparisonKeywords: ['TechlyUp vs Scaler', 'TechlyUp vs Coding Ninjas', 'TechlyUp vs Masai School', 'TechlyUp vs Udemy'],
    pillarBase: 'training',
    primaryCTA: 'Build skills',
    secondaryCTA: 'View training paths',
    leadMagnets: ['job-ready skills checklist', 'AI execution roadmap', 'technical career growth guide'],
    schemaTypes: ['Organization', 'WebSite', 'Product', 'Service', 'FAQPage', 'Article', 'BreadcrumbList'],
    canonicalBaseUrl: 'https://techlyup.com',
    preconnectDomains: ['https://fonts.gstatic.com', 'https://www.googletagmanager.com']
  })
}
