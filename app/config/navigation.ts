import { resolveBrandDNA } from './brandDNA'

export const getNavigation = (brandKey?: string) => resolveBrandDNA(brandKey).navigation.header
