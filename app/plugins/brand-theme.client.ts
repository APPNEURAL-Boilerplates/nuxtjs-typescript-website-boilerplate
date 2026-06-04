import { applyBrandTheme } from '~/utils/brand'

export default defineNuxtPlugin(() => {
  const { brand } = useBrandDNA()
  applyBrandTheme(brand.value)
  watch(brand, (nextBrand) => applyBrandTheme(nextBrand), { deep: true })
})
