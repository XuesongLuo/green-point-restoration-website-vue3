import { boardUpMailAvailable, limitBoardUpRequests, sendSiteMail } from '../utils/board-up'

const common = {
  first_name: 'First name', last_name: 'Last name', city: 'City',
  state: 'State', zip: 'ZIP', email: 'Email', phone: 'Phone',
}
const contact = { name: 'Name', email: 'Email', phone: 'Phone', note: 'Message' }
const service = { ...common, street: 'Street', apt: 'Unit', service_scope: 'Property type', service_type: 'Service', referral_source: 'Referral source' }
const optional = new Set(['apt', 'referral_source'])

export default defineEventHandler(async event => {
  setHeader(event, 'Cache-Control', 'no-store')
  const origin = getHeader(event, 'origin')
  const trustIIS = process.env.GREENPOINT_IIS_PROXY === '1' && event.node.req.socket.remoteAddress === '127.0.0.1'
  const publicHost = trustIIS ? getHeader(event, 'x-forwarded-host')?.toLowerCase() : undefined
  const validOrigin = trustIIS
    ? (publicHost === 'greenpointrestore.com' || publicHost === 'www.greenpointrestore.com')
      && origin === 'https://' + publicHost
    : origin === getRequestURL(event).origin
  if (origin && !validOrigin) {
    throw createError({ statusCode: 403, statusMessage: 'Invalid request origin.' })
  }
  if (getHeader(event, 'content-type')?.split(';')[0]?.trim().toLowerCase() !== 'application/json') {
    throw createError({ statusCode: 415, statusMessage: 'JSON requests required.' })
  }
  if (!boardUpMailAvailable(event)) throw createError({ statusCode: 503, statusMessage: 'Online requests are unavailable.' })
  limitBoardUpRequests(event)
  const reader = getRequestWebStream(event)?.getReader()
  if (!reader) throw createError({ statusCode: 400, statusMessage: 'Missing request body.' })
  const chunks: Uint8Array[] = []
  let size = 0
  try {
    while (true) {
      const chunk = await reader.read()
      if (chunk.done) break
      size += chunk.value.byteLength
      if (size > 16384) {
        void reader.cancel().catch(() => {})
        throw createError({ statusCode: 413, statusMessage: 'Request too large.' })
      }
      chunks.push(chunk.value)
    }
  } finally {
    reader.releaseLock()
  }
  let body: Record<string, unknown>
  try { body = JSON.parse(Buffer.concat(chunks).toString('utf8')) } catch {
    throw createError({ statusCode: 400, statusMessage: 'Invalid request.' })
  }
  if (body?.kind !== 'contact' && body?.kind !== 'service' && body?.kind !== 'callback') {
    throw createError({ statusCode: 400, statusMessage: 'Invalid request type.' })
  }
  if (body.kind === 'callback') {
    const services = new Set([
      'Water damage / flooding', 'Fire & smoke damage', 'Mold remediation',
      'Emergency board-up', 'Reconstruction / rebuild', 'Other / not sure',
    ])
    const limits = { name: 120, zip: 5, phone: 40, email: 254, service: 100, details: 3000 }
    const clean: Record<string, string> = {}
    const invalid = () => createError({ statusCode: 400, statusMessage: 'Please check your callback request.' })
    if (body.website !== undefined && body.website !== '') throw invalid()
    for (const [key, limit] of Object.entries(limits)) {
      const value = body[key] ?? ''
      if (typeof value !== 'string' || value.length > limit || /\x00/.test(value)
        || (key !== 'details' && /[\r\n]/.test(value))) throw invalid()
      clean[key] = value.trim()
    }
    const { name = '', zip = '', phone = '', email = '', service = '', details = '' } = clean
    if (!name || !/^\d{5}$/.test(zip) || !services.has(service) || (!phone && !email)
      || (phone && (!/^[\d\s()+.\-]+$/.test(phone) || phone.replace(/\D/g, '').length < 7 || phone.replace(/\D/g, '').length > 15))
      || (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) throw invalid()
    await sendSiteMail(event, '[Restoration Callback] New Website Inquiry', [
      `Name: ${name}`, `Property ZIP: ${zip}`, `Phone: ${phone || 'Not supplied'}`,
      `Email: ${email || 'Not supplied'}`, `Type of damage: ${service}`,
      'Optional details:', details, 'Source: Homepage callback form',
    ])
    return { ok: true }
  }
  const fields = body.kind === 'contact' ? contact : service
  const lines: string[] = []
  for (const [key, label] of Object.entries(fields)) {
    const value = body[key] ?? ''
    if (typeof value !== 'string' || value.length > (key === 'note' ? 4000 : 300)
      || (!optional.has(key) && !(body.kind === 'contact' && key === 'phone') && !value.trim())
      || (key === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()))) {
      throw createError({ statusCode: 400, statusMessage: 'Please check your form fields.' })
    }
    if (value.trim()) lines.push(`${label}: ${value.trim()}`)
  }
  if (body.kind === 'service') for (const [key, label] of [['sms_opt_in', 'SMS opt-in'], ['email_opt_in', 'Email opt-in']] as const) {
    lines.push(`${label}: ${body[key] === true || body[key] === 'yes' ? 'Yes' : 'No'}`)
  }
  await sendSiteMail(event, body.kind === 'contact' ? '[General Inquiry] Website Contact Message' : '[Restoration Request] New Service Application', lines)
  return { ok: true }
})