import { resolveBrandDNA } from '~/config/brandDNA'
import { getAllAuthorityPages } from '~/utils/contentStrategy'
import { blogPosts, caseStudies, industries, products, solutions } from '~/utils/constants'

const staticRoutes = [
  '/',
  '/about',
  '/company',
  '/contact',
  '/pricing',
  '/features',
  '/use-cases',
  '/compare',
  '/alternatives',
  '/best',
  '/resources',
  '/guides',
  '/glossary',
  '/faqs',
  '/customers',
  '/case-studies',
  '/tools',
  '/templates',
  '/free-resources',
  '/learn',
  '/privacy-policy',
  '/terms-and-conditions'
]

export default defineEventHandler(() => {
  const brand = resolveBrandDNA(process.env.NUXT_PUBLIC_BRAND)
  const authorityRoutes = getAllAuthorityPages(brand).map((page) => page.path)
  const dynamicRoutes = [
    ...products.map((item) => `/products/${item.slug}`),
    ...blogPosts.map((item) => `/blog/${item.slug}`),
    ...caseStudies.map((item) => `/case-studies/${item.slug}`),
    ...solutions.map((slug) => `/solutions/${slug}`),
    ...industries.map((slug) => `/industries/${slug}`)
  ]

  return Array.from(new Set([...staticRoutes, ...authorityRoutes, ...dynamicRoutes])).map((loc) => ({
    loc,
    changefreq: loc === '/' ? 'weekly' : 'monthly',
    priority: loc === '/' ? 1 : 0.7
  }))
})
