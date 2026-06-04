import type { BrandKey } from '~/types/brand'
import { resolveBrandDNA, resolveBrandKey } from '~/config/brandDNA'

export const useBrandStore = defineStore('brand', () => {
  const config = useRuntimeConfig()
  const activeBrandKey = ref<BrandKey>(resolveBrandKey(String(config.public.brand || 'default')))
  const brand = computed(() => resolveBrandDNA(activeBrandKey.value))

  function setBrand(key: string) {
    activeBrandKey.value = resolveBrandKey(key)
  }

  return { activeBrandKey, brand, setBrand }
})
