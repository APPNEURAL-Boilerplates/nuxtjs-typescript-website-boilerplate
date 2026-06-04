<template>
  <main>
    <AppSection tone="dark">
      <Breadcrumbs :items="breadcrumbItems" />
      <div class="mt-8 max-w-3xl">
        <AppBadge>{{ hub.eyebrow }}</AppBadge>
        <h1 class="mt-5 text-4xl font-bold tracking-normal text-white sm:text-5xl">{{ pageTitle }}</h1>
        <p class="mt-5 text-lg leading-8 text-slate-300">{{ pageDescription }}</p>
        <div class="mt-8 flex flex-wrap gap-3">
          <AppButton :to="brand.navigation.cta.to">{{ marketingSEO.conversion.primaryCTA }}</AppButton>
          <AppButton variant="secondary" to="/resources">{{ marketingSEO.conversion.secondaryCTA }}</AppButton>
        </div>
      </div>
    </AppSection>

    <AppSection>
      <div class="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <AppBadge>Direct answer</AppBadge>
          <h2 class="mt-4 text-2xl font-bold tracking-normal text-slate-950">{{ directAnswerTitle }}</h2>
          <p class="mt-4 text-sm leading-7 text-slate-600">{{ directAnswer }}</p>
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
          <AppCard v-for="item in proofItems" :key="item">
            <h3 class="text-base font-semibold text-slate-950">{{ item }}</h3>
            <p class="mt-3 text-sm leading-6 text-slate-600">Expand this into proof, screenshots, metrics, quotes, or examples for the final brand.</p>
          </AppCard>
        </div>
      </div>
    </AppSection>

    <ProblemSection />
    <SolutionSection />
    <DifferentiationSection />
    <BenefitStack />
    <CompetitorComparison v-if="family === 'compare' || family === 'alternatives' || family === 'best'" />
    <LeadMagnetSection />
    <ObjectionHandling />
    <InternalLinks :links="internalLinks" />
    <FAQSchema :items="faqs" />
    <ConversionCTA class="mx-auto my-12 max-w-5xl" :location="family" />
  </main>
</template>

<script setup lang="ts">
import type { AuthorityRouteFamily } from '~/utils/contentStrategy'
import { faqs } from '~/utils/constants'
import { getAuthorityHub, getAuthorityPage } from '~/utils/contentStrategy'

const props = defineProps<{
  family: AuthorityRouteFamily
  slug?: string
}>()

const { brand, marketingSEO } = useBrandDNA()
const route = useRoute()
const hub = computed(() => getAuthorityHub(props.family, brand.value))
const page = computed(() => props.slug ? getAuthorityPage(props.family, props.slug, brand.value) : undefined)

const pageTitle = computed(() => page.value?.title || hub.value.title)
const pageDescription = computed(() => page.value?.description || hub.value.description)
const targetKeyword = computed(() => page.value?.targetKeyword || marketingSEO.value.keywords.primary[0] || marketingSEO.value.positioning.category)

const breadcrumbItems = computed(() => [
  { label: 'Home', to: '/' },
  { label: hub.value.title, to: hub.value.path },
  ...(page.value ? [{ label: page.value.title, to: route.path }] : [])
])

const directAnswerTitle = computed(() => `What is ${targetKeyword.value}?`)
const directAnswer = computed(() => `${targetKeyword.value} is treated as a search-focused topic inside ${brand.value.identity.name}. This page structure is designed for clear answers, structured headings, internal links, schema, proof, FAQs, and conversion paths.`)
const proofItems = computed(() => [
  ...marketingSEO.value.positioning.trustFactors.slice(0, 3),
  ...marketingSEO.value.conversion.trustSections.slice(0, 3)
])

const internalLinks = computed(() => [
  { label: 'Features', to: '/features', description: 'Capability pages connected to buyer search intent.' },
  { label: 'Use cases', to: '/use-cases', description: 'Outcome pages for audiences, industries, and workflows.' },
  { label: 'Guides', to: '/guides', description: 'Educational pages that support content authority.' }
])

useSeo(pageTitle.value, pageDescription.value)
useCanonical(route.path)
</script>
