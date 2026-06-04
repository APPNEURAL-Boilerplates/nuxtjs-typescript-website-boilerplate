export interface NavigationItem {
  label: string
  to: string
  description?: string
  children?: NavigationItem[]
}

export interface FooterGroup {
  title: string
  links: NavigationItem[]
}
