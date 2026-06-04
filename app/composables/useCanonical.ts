export function useCanonical(path?: string) {
  const route = useRoute()
  const { marketingSEO } = useBrandDNA()

  const canonical = computed(() => new URL(path || route.path, marketingSEO.value.seoDefaults.canonicalBaseUrl).toString())

  useHead({
    link: [
      { rel: 'canonical', href: canonical.value }
    ]
  })

  return { canonical }
}
