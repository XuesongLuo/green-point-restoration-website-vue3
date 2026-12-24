const STORAGE_KEY = 'gp_request_service'
const textFields = ['first_name', 'last_name', 'street', 'apt', 'city', 'state', 'zip', 'email', 'phone', 'service_scope', 'service_type', 'referral_source'] as const
type TextField = typeof textFields[number]
type RequestData = Partial<Record<TextField, string>> & { sms_opt_in?: boolean; email_opt_in?: boolean }

/** Preserve the form draft while sending the completed request through the server. */
export function useRequestService() {
  const request = ref<RequestData>({})
  const sending = ref(false)
  const sendError = ref('')
  function readSaved(): RequestData {
    try {
      const saved: unknown = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '{}')
      if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return {}
      const clean: RequestData = {}
      const values = saved as Record<string, unknown>
      for (const field of textFields) if (typeof values[field] === 'string') clean[field] = values[field]
      clean.sms_opt_in = values.sms_opt_in === true
      clean.email_opt_in = values.email_opt_in === true
      return clean
    } catch { return {} }
  }
  onMounted(() => {
    request.value = readSaved()
    const form = document.querySelector<HTMLFormElement>('#rs-step1-form, #rs-step2-form')
    if (!form) return
    for (const field of textFields) {
      const value = request.value[field]
      if (!value) continue
      for (const input of form.querySelectorAll<HTMLInputElement | HTMLSelectElement>(`[name="${field}"]`)) {
        if (input instanceof HTMLInputElement && input.type === 'radio') input.checked = input.value === value
        else input.value = value
      }
    }
    for (const name of ['sms_opt_in', 'email_opt_in'] as const) {
      const input = form.querySelector<HTMLInputElement>(`[name="${name}"]`)
      if (input) input.checked = request.value[name] === true
    }
  })
  function save(partial: RequestData) {
    request.value = { ...readSaved(), ...partial }
    // If browser storage is unavailable, stay on this step instead of claiming completion.
    try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(request.value)); return true }
    catch { return false }
  }
  async function submitStep1(event: SubmitEvent) {
    const form = event.currentTarget as HTMLFormElement
    if (!form.reportValidity()) return
    const data = new FormData(form)
    const value = (name: string) => String(data.get(name) || '')
    if (!save({
      first_name: value('first_name'), last_name: value('last_name'), street: value('street'),
      apt: value('apt'), city: value('city'), state: value('state').toUpperCase(),
      zip: value('zip'), email: value('email'), phone: value('phone'),
      sms_opt_in: data.get('sms_opt_in') === 'yes', email_opt_in: data.get('email_opt_in') === 'yes',
    })) return
    await navigateTo('/request-service-step2.html')
  }
  async function submitStep2(event: SubmitEvent) {
    if (sending.value) return
    sendError.value = ''
    const form = event.currentTarget as HTMLFormElement
    if (!form.reportValidity()) return
    const data = new FormData(form)
    if (!save({
      service_scope: String(data.get('service_scope') || 'residential'),
      service_type: String(data.get('service_type') || ''),
      referral_source: String(data.get('referral_source') || ''),
    })) return
    sending.value = true
    try {
      await $fetch('/api/site-request', { method: 'POST', body: { ...request.value, kind: 'service' } })
      recordOpenAiLead(); await navigateTo('/request-service-complete.html')
    } catch {
      sendError.value = 'Your request could not be sent. Check your contact details, try again, or call (714) 882-9008.'
    } finally {
      sending.value = false
    }
  }
  // Text interpolation prevents address data from being interpreted as HTML.
  const addressLines = computed(() => {
    const data = request.value
    const lines = [data.street || '']
    if (data.apt) lines.push(data.apt)
    const cityState = [data.city, data.state].filter(Boolean).join(', ')
    const lastLine = [cityState, data.zip].filter(Boolean).join(' ')
    if (lastLine) lines.push(lastLine)
    return lines
  })
  const fullName = computed(() => [request.value.first_name, request.value.last_name].filter(Boolean).join(' '))
  const scopeLabel = computed(() => ({ residential: 'Residential', commercial: 'Commercial' })[request.value.service_scope || 'residential'] || 'Residential')
  const serviceLabel = computed(() => ({ water: 'Water Damage Restoration', fire: 'Fire & Smoke Damage', mold: 'Mold Removal & Remediation', rebuild: 'Rebuild / Reconstruction', other: 'Other Service' })[request.value.service_type || ''] || '')
  const referralLabel = computed(() => ({ google: 'Google / Online Search', yelp: 'Yelp', insurance: 'Insurance Company', friend: 'Friend / Family', mail: 'Direct Mail / Flyer', other: 'Other' })[request.value.referral_source || ''] || 'Online Form')
  return { request, submitStep1, submitStep2, sending, sendError, addressLines, fullName, scopeLabel, serviceLabel, referralLabel }
}
