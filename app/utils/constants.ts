import type { BlogPost } from '~/types/blog'
import type { FooterGroup, NavigationItem } from '~/types/navigation'
import type { Product } from '~/types/product'

export const companyName = 'Neural Enterprise'

export const navigation: NavigationItem[] = [
  {
    label: 'Platform',
    to: '/platform',
    children: [
      { label: 'Overview', to: '/platform/overview', description: 'Unified operating layer for AI products.' },
      { label: 'Features', to: '/platform/features', description: 'Workflow, analytics, automation, and governance.' },
      { label: 'Integrations', to: '/platform/integrations', description: 'Connect CRM, data, cloud, and support tools.' },
      { label: 'Security', to: '/platform/security', description: 'Enterprise controls, audit trails, and compliance.' },
      { label: 'Developers', to: '/platform/developers', description: 'APIs, SDKs, docs, and sandbox tooling.' }
    ]
  },
  {
    label: 'Solutions',
    to: '/solutions',
    children: [
      { label: 'Startups', to: '/solutions/startups' },
      { label: 'Enterprises', to: '/solutions/enterprises' },
      { label: 'AI Automation', to: '/solutions/ai-automation' },
      { label: 'Customer Support', to: '/solutions/customer-support' }
    ]
  },
  {
    label: 'Industries',
    to: '/industries',
    children: [
      { label: 'Banking', to: '/industries/banking' },
      { label: 'Healthcare', to: '/industries/healthcare' },
      { label: 'Ecommerce', to: '/industries/ecommerce' },
      { label: 'Manufacturing', to: '/industries/manufacturing' }
    ]
  },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Resources', to: '/resources' }
]

export const footerGroups: FooterGroup[] = [
  {
    title: 'Company',
    links: [
      { label: 'About', to: '/about' },
      { label: 'Leadership', to: '/leadership' },
      { label: 'Careers', to: '/careers' },
      { label: 'Contact', to: '/contact' }
    ]
  },
  {
    title: 'Platform',
    links: [
      { label: 'Products', to: '/products' },
      { label: 'API', to: '/platform/api' },
      { label: 'Security', to: '/security' },
      { label: 'Compliance', to: '/compliance' }
    ]
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blog', to: '/blog' },
      { label: 'Case Studies', to: '/case-studies' },
      { label: 'Docs', to: '/docs' },
      { label: 'Help Center', to: '/help-center' }
    ]
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', to: '/privacy-policy' },
      { label: 'Terms', to: '/terms-and-conditions' },
      { label: 'Cookies', to: '/cookie-policy' }
    ]
  }
]

export const features = [
  { title: 'Composable workflows', description: 'Launch repeatable AI and SaaS workflows without duplicating business logic.' },
  { title: 'Enterprise governance', description: 'Roles, permissions, approvals, audit logs, and policy controls from day one.' },
  { title: 'Realtime visibility', description: 'Track usage, product health, pipeline activity, and operational performance.' },
  { title: 'Developer velocity', description: 'Typed APIs, reusable components, and Nuxt conventions for fast delivery.' },
  { title: 'Conversion journeys', description: 'Lead capture, demo requests, newsletter funnels, and sales-ready pages.' },
  { title: 'Global-ready SEO', description: 'Structured metadata, route rules, sitemap support, and clean content models.' }
]

export const products: Product[] = [
  { slug: 'ai-command-center', title: 'AI Command Center', description: 'Control AI initiatives, metrics, prompts, approvals, and outcomes in one place.', features: ['Governance', 'Dashboards', 'Approvals'] },
  { slug: 'automation-studio', title: 'Automation Studio', description: 'Build and operate business workflows across teams, systems, and data sources.', features: ['Workflow builder', 'Integrations', 'Monitoring'] },
  { slug: 'customer-intelligence', title: 'Customer Intelligence', description: 'Unify customer context, support signals, and revenue insights for growth teams.', features: ['Segmentation', 'Insights', 'Routing'] }
]

export const solutions = [
  'startups',
  'enterprises',
  'education',
  'healthcare',
  'fintech',
  'retail',
  'logistics',
  'ai-automation',
  'sales',
  'customer-support'
]

export const industries = [
  'banking',
  'insurance',
  'education',
  'healthcare',
  'ecommerce',
  'logistics',
  'manufacturing',
  'real-estate'
]

export const pricingPlans = [
  { name: 'Starter', price: '$99', description: 'For teams validating a product motion.', features: ['Core website pages', 'Lead forms', 'Basic dashboard'] },
  { name: 'Growth', price: '$299', description: 'For scaling SaaS and AI platforms.', features: ['Advanced sections', 'Usage analytics', 'Priority support'] },
  { name: 'Enterprise', price: 'Custom', description: 'For complex organizations and compliance needs.', features: ['SSO', 'Audit logs', 'Custom onboarding'] }
]

export const faqs = [
  { question: 'Can this boilerplate support multiple brands?', answer: 'Yes. Runtime config, shared constants, and reusable sections make it straightforward to customize brand, copy, navigation, and page content.' },
  { question: 'Does it include server routes?', answer: 'Yes. Contact, demo, newsletter, lead, and health endpoints are included with validation-ready handlers.' },
  { question: 'Is it dashboard-ready?', answer: 'Yes. Dashboard and admin layouts, sidebars, middleware, stores, and starter pages are included.' }
]

export const testimonials = [
  { quote: 'We launched a polished enterprise site and internal dashboard foundation in days, not months.', name: 'Maya Chen', title: 'VP Product, AtlasWorks' },
  { quote: 'The structure gave our design, engineering, and growth teams a shared system immediately.', name: 'Daniel Brooks', title: 'CTO, Northstar AI' },
  { quote: 'Everything from SEO to conversion pages was already considered.', name: 'Priya Shah', title: 'Founder, SignalCloud' }
]

export const caseStudies = [
  { slug: 'global-ai-rollout', title: 'Global AI rollout', excerpt: 'How a distributed enterprise standardized AI operations across business units.' },
  { slug: 'support-automation', title: 'Support automation', excerpt: 'Reducing response times with governed AI workflows and escalation controls.' }
]

export const blogPosts: BlogPost[] = [
  { slug: 'enterprise-ai-platforms', title: 'What enterprise AI platforms need in production', excerpt: 'A practical guide to trust, velocity, observability, and adoption.', author: 'Product Team', publishedAt: '2026-05-12', category: 'AI' },
  { slug: 'nuxt-saas-architecture', title: 'Nuxt architecture for SaaS websites', excerpt: 'How to organize reusable routes, sections, stores, and server endpoints.', author: 'Engineering Team', publishedAt: '2026-05-19', category: 'Engineering' }
]

export const integrations = ['Salesforce', 'HubSpot', 'Slack', 'Azure', 'AWS', 'Google Cloud', 'Zendesk', 'Stripe']
