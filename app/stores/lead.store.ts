import type { Lead } from '~/types/lead'

export const useLeadStore = defineStore('lead', () => {
  const leads = ref<Lead[]>([])

  async function submitLead(lead: Lead) {
    const response = await $fetch('/api/lead', { method: 'POST', body: lead })
    leads.value.unshift(lead)
    return response
  }

  return { leads, submitLead }
})
