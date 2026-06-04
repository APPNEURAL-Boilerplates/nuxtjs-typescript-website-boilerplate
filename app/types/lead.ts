export type LeadSource = 'contact' | 'demo' | 'newsletter' | 'sales' | 'trial'

export interface Lead {
  name?: string
  email: string
  company?: string
  phone?: string
  message?: string
  source: LeadSource
}
