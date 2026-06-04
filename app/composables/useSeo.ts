import { buildSeo } from '~/utils/seo'

export function useSeo(title: string, description: string) {
  useHead(buildSeo(title, description))
}
