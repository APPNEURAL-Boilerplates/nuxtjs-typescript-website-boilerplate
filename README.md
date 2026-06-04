# Enterprise Nuxt Boilerplate

A production-ready Nuxt 4, Vue 3, TypeScript, Tailwind CSS, and Pinia boilerplate for SaaS websites, AI platforms, corporate websites, training platforms, product sites, conversion funnels, dashboards, and admin portals.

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
- Keep route, SEO, navigation, and business constants in `app/utils`.
- Prefer typed props, typed stores, and reusable composables.
- Avoid hardcoding secrets or private service credentials.

## Deployment

1. Set environment variables in your hosting platform.
2. Run `npm run build`.
3. Deploy the generated Nuxt server output for SSR, or run `npm run generate` for compatible static hosting.
4. Configure production domain, sitemap URL, robots policy, analytics, and email/API integrations.
