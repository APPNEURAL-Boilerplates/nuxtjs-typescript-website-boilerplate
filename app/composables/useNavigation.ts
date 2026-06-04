export function useNavigation() {
  const brandDNA = useBrandDNA()
  return {
    navigation: brandDNA.navigation,
    footerGroups: brandDNA.footer,
    cta: computed(() => brandDNA.brand.value.navigation.cta)
  }
}
