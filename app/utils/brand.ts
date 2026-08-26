import type { BrandDNA } from '~/types/brand'

export const radiusClassMap = {
  none: 'rounded-none',
  sm: 'rounded-none',
  md: 'rounded-none',
  lg: 'rounded-none',
  xl: 'rounded-none',
  '2xl': 'rounded-none',
  full: 'rounded-none'
} as const

export function applyBrandTheme(brand: BrandDNA) {
  if (!import.meta.client) return
  const root = document.documentElement
  const variables: Record<string, string> = {
    '--brand-primary': brand.colors.primary,
    '--brand-secondary': brand.colors.secondary,
    '--brand-accent': brand.colors.accent,
    '--brand-background': brand.colors.background,
    '--brand-surface': brand.colors.surface,
    '--brand-text': brand.colors.text,
    '--brand-muted': brand.colors.muted,
    '--brand-border': brand.colors.border,
    '--brand-success': brand.colors.success,
    '--brand-warning': brand.colors.warning,
    '--brand-error': brand.colors.error,
    '--brand-gradient-from': brand.colors.gradient.from,
    '--brand-gradient-via': brand.colors.gradient.via || brand.colors.gradient.from,
    '--brand-gradient-to': brand.colors.gradient.to,
    '--brand-heading-font': brand.typography.headingFont,
    '--brand-body-font': brand.typography.bodyFont,
    '--brand-heading-weight': brand.typography.headingWeight,
    '--brand-body-weight': brand.typography.bodyWeight,
    '--brand-heading-tracking': brand.typography.headingTracking,
    '--brand-body-tracking': brand.typography.bodyTracking
  }
  for (const [key, value] of Object.entries(variables)) root.style.setProperty(key, value)
}
