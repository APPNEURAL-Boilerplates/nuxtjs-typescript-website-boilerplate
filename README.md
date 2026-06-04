# nuxtjs-typescript-website-boilerplate

A production-ready Nuxt 4, Vue 3, TypeScript, Tailwind CSS, and Pinia boilerplate powered by a centralized BrandDNA design system.

The goal is simple: create many different brand websites by editing one typed BrandDNA configuration instead of rewriting components.

The boilerplate is also a MarketingSEO system. It is built to provide the technical, content, trust, performance, and conversion foundations needed to compete for high-value Google and AI-search visibility. It does not claim or guarantee rankings, but it gives each brand the infrastructure expected from a serious ranking-focused website.

## Stack

- Nuxt 4 with `app/` source directory
- Vue 3 and TypeScript
- Tailwind CSS
- Pinia stores
- Nuxt SEO, sitemap, and robots support
- Server API routes
- Runtime config and `.env.example`
- Auth, guest, admin, and permission middleware
- Marketing pages, dynamic content routes, dashboard pages, and admin pages
- BrandDNA profiles for `default`, `smartlyup`, `techlyup`, and `appneural`

## BrandDNA Concept

BrandDNA controls:

- Brand identity, logo paths, tagline, contact email, website URL, and social links
- Colors, gradients, text, surfaces, borders, and status colors
- Typography, weights, and letter spacing
- Header, footer, hero, container, spacing, radius, and layout variants
- Button, card, badge, section, CTA, pricing, and testimonial styling
- Content tone and CTA labels
- SEO defaults, keywords, title template, and OG image
- Header navigation, mega menu items, mobile menu, and footer columns
- MarketingSEO DNA for positioning, keywords, content strategy, conversion, schema, analytics, and performance

## MarketingSEO DNA

Each brand includes:

- `positioning`: category, audience, primary problem, UVP, differentiation, competitors, trust factors
- `keywords`: primary, secondary, long-tail, local, branded, and competitor-comparison keywords
- `contentStrategy`: pillar pages, landing pages, blog clusters, comparison pages, and use-case pages
- `conversion`: CTAs, lead magnets, enabled form types, trust sections, social proof, urgency blocks
- `seoDefaults`: title template, meta description pattern, OG image pattern, canonical URL, robots, schema types
- `performance`: Lighthouse target, image optimization, lazy loading, font optimization, critical CSS, preconnects
- `analytics`: analytics flags and conversion event names

MarketingSEO DNA is available through:

```ts
const {
  marketingSEO,
  primaryKeywords,
  allKeywords,
  pillarPages,
  landingPages,
  conversion,
  buildPageSeo
} = useMarketingSEO()
```

The SEO composable uses this DNA to set:

- canonical links
- robots directives
- keyword metadata
- OG URL and image
- Twitter card tags
- preconnect links
- JSON-LD schema foundations for Organization, WebSite, Product, Service, FAQPage, Article, BreadcrumbList, LocalBusiness, SoftwareApplication, and related schema types

Additional SEO utilities and components are included for:

- clean slug generation and keyword mapping
- meta title and meta description length validation
- canonical URL generation
- breadcrumb schema
- FAQ, article, organization, product, and service schema
- internal link blocks
- dynamic authority-page route generation
- analytics and conversion event tracking readiness

Ranking-focused page families include:

```txt
/features
/features/[slug]
/use-cases
/use-cases/[slug]
/compare
/compare/[slug]
/alternatives
/alternatives/[slug]
/best
/best/[slug]
/guides
/guides/[slug]
/glossary
/glossary/[slug]
/faqs
/faqs/[category]
/customers
/customers/[slug]
/case-studies
/case-studies/[slug]
/resources
/resources/[slug]
/tools
/tools/[slug]
/templates
/templates/[slug]
/free-resources
/free-resources/[slug]
/learn
/learn/[slug]
```

Every major public page should be built with:

- one clear H1 and a structured H2/H3 hierarchy
- unique title and meta description
- canonical URL
- Open Graph and Twitter tags
- schema markup
- internal links
- CTA section
- FAQ section where relevant
- keyword-aware content structure
- direct answer blocks for AI search and answer engines
- trust, proof, and EEAT signals

The intended outcome is a high-quality SEO and conversion foundation for category-leading websites. Actual ranking depends on content quality, backlinks, market competition, domain authority, technical deployment, indexing, and ongoing optimization.

Final quality goal:

```txt
Same Codebase + BrandDNA + MarketingSEO DNA = Multi-brand, ranking-focused, conversion-ready website engine.
```

Changing one BrandDNA file should change brand identity, design, layout style, tone, navigation, footer, SEO strategy, keyword targeting, marketing positioning, CTA strategy, page structure, and conversion flow. The boilerplate is intended to provide the strongest practical foundations for high ranking potential without claiming guaranteed rankings.

Brand files live in:

```txt
app/config/brandDNA/
  default.brand.ts
  smartlyup.brand.ts
  techlyup.brand.ts
  appneural.brand.ts
  index.ts
```

## Switching Brands

Set `NUXT_PUBLIC_BRAND` in `.env`:

```bash
NUXT_PUBLIC_BRAND=smartlyup
```

Supported values:

```txt
default
smartlyup
techlyup
appneural
```

The runtime config fallback is `default`.

## Creating A New Brand

1. Create `app/config/brandDNA/yourbrand.brand.ts`.
2. Export a typed `BrandDNA` object.
3. Add it to `brandDNARegistry` in `app/config/brandDNA/index.ts`.
4. Set `NUXT_PUBLIC_BRAND=yourbrand`.

The shared UI will pick up brand colors, layout variants, navigation, footer links, SEO defaults, and CTA labels automatically.

## Brand-Aware Components

These components consume BrandDNA directly:

- `AppButton`
- `AppCard`
- `AppBadge`
- `AppInput`
- `AppTextarea`
- `AppSelect`
- `AppSection`
- `AppContainer`
- `AppHeader`
- `AppFooter`
- `MobileMenu`
- `MegaMenu`
- `HeroSection`
- `BrandLogo`
- `BrandHero`
- `BrandSection`
- `BrandCTA`
- `BrandThemeProvider`

Use `useBrandDNA()` for helpers:

```ts
const {
  brand,
  colors,
  layout,
  navigation,
  footer,
  seo,
  marketingSEO,
  getButtonClass,
  getCardClass,
  getSectionClass,
  getContainerClass
} = useBrandDNA()
```

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Commands

```bash
npm run dev
npm run build
npm run preview
npm run generate
npm run typecheck
npm run lint
```

## Folder Structure

```txt
app/
  assets/
    css/
    images/
  components/
    common/
    layout/
    marketing/
    forms/
    dashboard/
    admin/
  composables/
  layouts/
  middleware/
  pages/
  plugins/
  stores/
  types/
  utils/
server/
  api/
  middleware/
  utils/
public/
  images/
  favicon.ico
  robots.txt
```

## Environment Variables

Copy `.env.example` to `.env` and set production values:

```bash
NUXT_PUBLIC_APP_NAME=
NUXT_PUBLIC_SITE_URL=
NUXT_PUBLIC_BRAND=default
NUXT_PUBLIC_API_BASE_URL=
API_SECRET=
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=
```

## Pages

The boilerplate includes public company pages, product/platform pages, solutions, industries, resources, conversion flows, auth pages, dashboard views, admin views, error pages, and a maintenance page. Dynamic routes are included for products, solutions, industries, blog posts, case studies, and docs.

## Server API Routes

- `POST /api/contact`
- `POST /api/demo-request`
- `POST /api/newsletter`
- `POST /api/lead`
- `GET /api/health`

## Coding Standards

- Keep pages thin and data-driven.
- Put shared UI in `app/components/common`.
- Put page sections in `app/components/marketing`.
- Put brand-specific design decisions in `app/config/brandDNA`.
- Keep route, SEO, navigation, and business constants in `app/utils`.
- Prefer typed props, typed stores, and reusable composables.
- Avoid hardcoding secrets or private service credentials.

## Deployment

1. Set environment variables in your hosting platform.
2. Run `npm run build`.
3. Deploy the generated Nuxt server output for SSR, or run `npm run generate` for compatible static hosting.
4. Configure production domain, sitemap URL, robots policy, analytics, and email/API integrations.
