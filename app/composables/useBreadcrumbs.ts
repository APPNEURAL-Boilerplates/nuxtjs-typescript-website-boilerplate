import { breadcrumbSchema } from '~/utils/schema'

export function useBreadcrumbs(items?: Array<{ label: string, to: string }>) {
  const route = useRoute()
  const { marketingSEO } = useBrandDNA()

  const breadcrumbs = computed(() => {
    if (items?.length) return items

    const segments = route.path.split('/').filter(Boolean)
    return [
      { label: 'Home', to: '/' },
      ...segments.map((segment, index) => ({
        label: segment.split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
        to: `/${segments.slice(0, index + 1).join('/')}`
      }))
    ]
  })

  const schema = computed(() => breadcrumbSchema(breadcrumbs.value, marketingSEO.value.seoDefaults.canonicalBaseUrl))

  return { breadcrumbs, schema }
}
