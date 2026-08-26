import type { BrandDNA } from '~/types/brand'
import { createMarketingSEODNA } from './marketingSEO'

export const smartlyupBrand: BrandDNA = {
  identity: {
    name: 'SmartlyUp',
    tagline: 'Learn in reels. Grow with mentors.',
    description: 'A social learning platform with free short learning reels, verified instructors, premium live sessions, mentor discovery, and community-based growth.',
    logo: { light: '/images/smartlyup-light.svg', dark: '/images/smartlyup-dark.svg', icon: '/images/smartlyup-icon.svg' },
    url: 'https://smartlyup.com',
    email: 'hello@smartlyup.com',
    social: { instagram: 'https://instagram.com/smartlyup', youtube: 'https://youtube.com/@smartlyup', linkedin: 'https://linkedin.com/company/smartlyup' }
  },
  colors: {
    primary: '#ec4899',
    secondary: '#4f46e5',
    accent: '#06b6d4',
    background: '#fff7fb',
    surface: '#ffffff',
    text: '#181026',
    muted: '#7c6f8f',
    border: '#f3d7ea',
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    gradient: { from: '#ec4899', via: '#8b5cf6', to: '#06b6d4' }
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
    headerVariant: 'centered',
    footerVariant: 'multiColumn',
    heroVariant: 'gradient',
    container: 'wide',
    sectionSpacing: 'normal',
    cardRadius: 'none',
    buttonRadius: 'none'
  },
  components: {
    buttonVariant: 'gradient',
    cardVariant: 'shadow',
    badgeVariant: 'soft',
    sectionVariant: 'muted'
  },
  content: {
    tone: 'friendly',
    primaryCTA: 'Start learning free',
    secondaryCTA: 'Find mentors'
  },
  seo: {
    title: 'SmartlyUp',
    titleTemplate: '%s | SmartlyUp',
    description: 'Free short learning reels, verified mentors, premium live learning, and social growth.',
    keywords: ['learning reels', 'mentors', 'live learning', 'social learning'],
    ogImage: '/images/og-smartlyup.png'
  },
  navigation: {
    header: [
      { label: 'Explore', to: '/products', children: [
        { label: 'Learning Reels', to: '/products/learning-reels', description: 'Short lessons that fit your day.' },
        { label: 'Live Sessions', to: '/products/live-sessions', description: 'Premium mentor-led learning.' },
        { label: 'Mentor Discovery', to: '/solutions/education', description: 'Find verified instructors.' }
      ] },
      { label: 'Mentors', to: '/solutions/education' },
      { label: 'Community', to: '/resources' },
      { label: 'Pricing', to: '/pricing' },
      { label: 'Blog', to: '/blog' }
    ],
    cta: { label: 'Join free', to: '/get-started' }
  },
  footer: {
    columns: [
      { title: 'Learn', links: [{ label: 'Reels', to: '/products' }, { label: 'Live Sessions', to: '/schedule-demo' }, { label: 'Mentors', to: '/solutions/education' }] },
      { title: 'Community', links: [{ label: 'Blog', to: '/blog' }, { label: 'Events', to: '/events' }, { label: 'Newsletter', to: '/newsletter' }] },
      { title: 'Company', links: [{ label: 'About', to: '/about' }, { label: 'Contact', to: '/contact' }, { label: 'Careers', to: '/careers' }] },
      { title: 'Legal', links: [{ label: 'Privacy', to: '/privacy-policy' }, { label: 'Terms', to: '/terms-and-conditions' }] }
    ]
  },
  marketingSEO: createMarketingSEODNA({
    brandName: 'SmartlyUp',
    category: 'Social learning and live mentorship platform',
    audience: ['students', 'working professionals', 'career switchers', 'mentors', 'instructors', 'lifelong learners'],
    primaryProblem: 'People consume random content online but do not get structured live guidance from verified mentors.',
    uniqueValueProposition: 'SmartlyUp combines free short learning reels with verified mentor-led live sessions and premium learning subscriptions.',
    differentiation: ['Free learning reels for discovery', 'Verified instructors and mentors', 'Live sessions instead of only recorded courses', 'Premium subscription-based mentorship', 'Social media style learning experience'],
    competitors: ['Udemy', 'Coursera', 'Unacademy', 'LinkedIn Learning', 'YouTube', 'Skillshare'],
    trustFactors: ['verified mentors', 'live learning sessions', 'community learning', 'premium expert access', 'structured learning paths'],
    primaryKeywords: ['online learning platform', 'live mentorship platform', 'social learning platform', 'learn from verified mentors'],
    secondaryKeywords: ['live online classes', 'mentor based learning', 'premium learning subscription', 'short learning videos', 'learning reels'],
    longTailKeywords: ['best platform to learn from verified mentors', 'online platform for live learning sessions', 'social media style learning app for students', 'premium live mentorship platform for professionals'],
    localKeywords: ['online learning platform India', 'live mentorship platform India'],
    brandedKeywords: ['SmartlyUp', 'SmartlyUp learning platform', 'SmartlyUp live sessions'],
    competitorComparisonKeywords: ['SmartlyUp vs Udemy', 'SmartlyUp vs Coursera', 'SmartlyUp vs Unacademy', 'SmartlyUp vs YouTube learning'],
    pillarBase: 'learning',
    primaryCTA: 'Start learning free',
    secondaryCTA: 'Find mentors',
    leadMagnets: ['free learning path', 'mentor discovery guide', 'weekly learning reels digest'],
    schemaTypes: ['Organization', 'WebSite', 'Product', 'Service', 'FAQPage', 'Article', 'BreadcrumbList'],
    canonicalBaseUrl: 'https://smartlyup.com',
    preconnectDomains: ['https://fonts.gstatic.com', 'https://www.youtube.com']
  })
}
