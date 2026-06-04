import { resolveBrandDNA } from './brandDNA'

export const getFooterColumns = (brandKey?: string) => resolveBrandDNA(brandKey).footer.columns
