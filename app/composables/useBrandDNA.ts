import { radiusClassMap } from '~/utils/brand'

export function useBrandDNA() {
  const brandStore = useBrandStore()
  const brand = computed(() => brandStore.brand)
  const colors = computed(() => brand.value.colors)
  const layout = computed(() => brand.value.layout)
  const navigation = computed(() => brand.value.navigation.header)
  const footer = computed(() => brand.value.footer.columns)
  const seo = computed(() => brand.value.seo)
  const marketingSEO = computed(() => brand.value.marketingSEO)

  function getButtonClass(variant?: 'primary' | 'secondary' | 'ghost' | 'danger') {
    const baseRadius = radiusClassMap[layout.value.buttonRadius]
    if (variant === 'danger') return `${baseRadius} bg-[var(--brand-error)] text-white hover:opacity-90`
    if (variant === 'ghost') return `${baseRadius} text-[var(--brand-text)] hover:bg-[var(--brand-border)]/40`
    if (variant === 'secondary') return `${baseRadius} border border-[var(--brand-border)] bg-[var(--brand-surface)] text-[var(--brand-text)] hover:bg-[var(--brand-background)]`

    const dnaVariant = brand.value.components.buttonVariant
    if (dnaVariant === 'gradient' || dnaVariant === 'premium') {
      return `${baseRadius} bg-gradient-to-r from-[var(--brand-gradient-from)] via-[var(--brand-gradient-via)] to-[var(--brand-gradient-to)] text-white shadow-enterprise hover:opacity-95`
    }
    if (dnaVariant === 'outline') return `${baseRadius} border border-[var(--brand-primary)] text-[var(--brand-primary)] hover:bg-[var(--brand-primary)] hover:text-white`
    if (dnaVariant === 'soft') return `${baseRadius} bg-[var(--brand-primary)]/10 text-[var(--brand-primary)] hover:bg-[var(--brand-primary)]/15`
    return `${baseRadius} bg-[var(--brand-primary)] text-white hover:opacity-90`
  }

  function getCardClass() {
    const radius = radiusClassMap[layout.value.cardRadius]
    const variant = brand.value.components.cardVariant
    if (variant === 'glass') return `${radius} border border-white/20 bg-white/10 shadow-enterprise backdrop-blur`
    if (variant === 'premium') return `${radius} border border-[var(--brand-border)] bg-[var(--brand-surface)] shadow-enterprise`
    if (variant === 'shadow') return `${radius} bg-[var(--brand-surface)] shadow-enterprise`
    if (variant === 'flat') return `${radius} bg-[var(--brand-surface)]`
    return `${radius} border border-[var(--brand-border)] bg-[var(--brand-surface)] shadow-sm`
  }

  function getSectionClass(variant?: 'light' | 'dark' | 'muted') {
    const spacing = {
      compact: 'py-10 sm:py-12',
      normal: 'py-14 sm:py-16',
      relaxed: 'py-16 sm:py-20'
    }[layout.value.sectionSpacing]
    if (variant === 'dark') return `${spacing} bg-gradient-to-br from-[var(--brand-gradient-from)] via-[var(--brand-gradient-via)] to-[var(--brand-gradient-to)] text-white`
    if (variant === 'muted') return `${spacing} bg-[var(--brand-background)] text-[var(--brand-text)]`
    return `${spacing} bg-[var(--brand-surface)] text-[var(--brand-text)]`
  }

  function getContainerClass() {
    return {
      narrow: 'mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8',
      default: 'mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8',
      wide: 'mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8',
      full: 'w-full px-4 sm:px-6 lg:px-8'
    }[layout.value.container]
  }

  return {
    activeBrandKey: computed(() => brandStore.activeBrandKey),
    brand,
    colors,
    layout,
    navigation,
    footer,
    seo,
    marketingSEO,
    setBrand: brandStore.setBrand,
    getButtonClass,
    getCardClass,
    getSectionClass,
    getContainerClass
  }
}
