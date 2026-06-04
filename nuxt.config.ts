export default defineNuxtConfig({
  compatibilityDate: '2026-06-04',
  devtools: { enabled: true },
  srcDir: 'app/',
  modules: [
    '@pinia/nuxt',
    '@vueuse/nuxt',
    '@nuxtjs/tailwindcss',
    '@nuxtjs/sitemap'
  ],
  components: [
    { path: '~/components', pathPrefix: false }
  ],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    apiSecret: process.env.API_SECRET,
    smtp: {
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    },
    public: {
      appName: process.env.NUXT_PUBLIC_APP_NAME || 'Neural Enterprise',
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://example.com',
      brand: process.env.NUXT_PUBLIC_BRAND || 'default',
      apiBaseUrl: process.env.NUXT_PUBLIC_API_BASE_URL || '/api'
    }
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      link: [{ rel: 'icon', href: '/favicon.ico' }],
      meta: [
        { name: 'theme-color', content: '#0f172a' },
        { name: 'format-detection', content: 'telephone=no' },
        { name: 'description', content: 'BrandDNA-powered Nuxt website boilerplate for reusable brand websites.' },
        { property: 'og:type', content: 'website' },
        { name: 'twitter:card', content: 'summary_large_image' }
      ]
    }
  },
  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL || 'https://example.com',
    name: process.env.NUXT_PUBLIC_APP_NAME || 'Neural Enterprise',
    description: 'Enterprise Nuxt boilerplate for SaaS, AI platforms, corporate websites, and admin dashboards.'
  },
  sitemap: {
    sources: [
      '/api/__sitemap__/urls'
    ],
    exclude: [
      '/admin/**',
      '/dashboard/**',
      '/auth/**',
      '/maintenance'
    ]
  },
  routeRules: {
    '/': { prerender: true },
    '/api/**': { cors: true },
    '/dashboard/**': { ssr: false },
    '/admin/**': { ssr: false }
  },
  typescript: {
    strict: true,
    typeCheck: false
  }
})
