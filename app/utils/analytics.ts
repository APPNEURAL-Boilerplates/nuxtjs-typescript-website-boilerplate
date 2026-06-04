type TrackingPayload = Record<string, string | number | boolean | undefined>

export function trackEvent(eventName: string, payload: TrackingPayload = {}) {
  if (import.meta.server) return

  window.dispatchEvent(new CustomEvent('marketingseo:event', {
    detail: {
      eventName,
      payload,
      timestamp: new Date().toISOString()
    }
  }))
}

export function trackConversion(eventName: string, payload: TrackingPayload = {}) {
  trackEvent(eventName, { ...payload, conversion: true })
}

export function trackCtaClick(label: string, location: string) {
  trackConversion('cta_click', { label, location })
}

export function trackFormSubmission(formName: string) {
  trackConversion('form_submit', { formName })
}
