import { resolveBrandDNA } from './brandDNA'

export const getSeoDefaults = (brandKey?: string) => resolveBrandDNA(brandKey).seo
