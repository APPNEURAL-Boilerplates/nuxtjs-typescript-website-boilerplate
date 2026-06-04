import type { BrandDNA, BrandKey } from '~/types/brand'
import { appneuralBrand } from './appneural.brand'
import { defaultBrand } from './default.brand'
import { smartlyupBrand } from './smartlyup.brand'
import { techlyupBrand } from './techlyup.brand'

export const brandDNARegistry: Record<BrandKey, BrandDNA> = {
  default: defaultBrand,
  smartlyup: smartlyupBrand,
  techlyup: techlyupBrand,
  appneural: appneuralBrand
}

export function resolveBrandDNA(key?: string): BrandDNA {
  return brandDNARegistry[(key || 'default').toLowerCase() as BrandKey] || defaultBrand
}

export function resolveBrandKey(key?: string): BrandKey {
  const normalized = (key || 'default').toLowerCase() as BrandKey
  return normalized in brandDNARegistry ? normalized : 'default'
}
