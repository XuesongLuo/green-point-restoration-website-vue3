import type { H3Event } from 'h3'
import { createError, getRequestIP, setHeader } from 'h3'
import { createTransport } from 'nodemailer'
import { boardUp } from '../../app/data/board-up'

export interface BoardUpRequest {
  name: string
  address: string
  phone: string
  situation: string
}

export function boardUpMailSettings(event: H3Event) {
  const config = useRuntimeConfig(event)
  return {
    host: String(config.smtpHost || '').trim(),
    port: Number(config.smtpPort),
    secure: String(config.smtpSecure) === 'true',
    user: String(config.smtpUser || '').trim(),
    password: String(config.smtpPassword || ''),
    to: String(config.boardUpTo || '').trim(),
    from: String(config.boardUpFrom || '').trim(),
  }
}

export function boardUpMailAvailable(event: H3Event) {
  const settings = boardUpMailSettings(event)
  const email = /^[^\s@<>\r\n,;]+@[^\s@<>\r\n,;]+\.[^\s@<>\r\n,;]+$/
  return Boolean(settings.host && settings.user && settings.password
    && Number.isInteger(settings.port) && settings.port > 0 && settings.port <= 65535
    && email.test(settings.to) && email.test(settings.from))
}

const attempts = new Map<string, { count: number; expires: number }>()
function pruneExpiredAttempts(now = Date.now()) {
  for (const [key, value] of attempts) {
    if (value.expires <= now) attempts.delete(key)
  }
}

// Clean up idle entries even when no new submissions arrive.
setInterval(pruneExpiredAttempts, 60_000).unref()

export function limitBoardUpRequests(event: H3Event) {
  const now = Date.now()
  if (attempts.size >= 10_000) {
    pruneExpiredAttempts(now)
    if (attempts.size >= 10_000) throw createError({ statusCode: 429, statusMessage: 'Please call for assistance.' })
  }
  // Do not trust client-supplied forwarded IP headers.
  const key = getRequestIP(event) || 'unknown'
  let entry = attempts.get(key)
  if (!entry || entry.expires <= now) {
    entry = { count: 0, expires: now + 10 * 60_000 }
    attempts.set(key, entry)
  }
  if (entry.count >= 5) {
    setHeader(event, 'Retry-After', Math.ceil((entry.expires - now) / 1000))
    throw createError({ statusCode: 429, statusMessage: 'Too many requests. Please call for assistance.' })
  }
  entry.count++
}

export function validateBoardUpRequest(body: unknown): BoardUpRequest {
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw createError({ statusCode: 400, statusMessage: 'Invalid service request.' })
  const values = body as Record<string, unknown>
  if (values.website !== undefined && values.website !== '') throw createError({ statusCode: 400, statusMessage: 'Invalid service request.' })
  const limits = { name: 120, address: 300, phone: 40, situation: 3000 }
  const clean = {} as BoardUpRequest
  for (const [field, limit] of Object.entries(limits) as [keyof BoardUpRequest, number][]) {
    const value = values[field]
    if (typeof value !== 'string' || (field !== 'situation' && !value.trim()) || value.length > limit || /\x00/.test(value)) throw createError({ statusCode: 400, statusMessage: 'Please complete all required fields.' })
    clean[field] = value.trim()
  }
  if (/[\r\n]/.test(clean.name) || !/^[\d\s()+.\-]+$/.test(clean.phone) || clean.phone.replace(/\D/g, '').length < 7 || clean.phone.replace(/\D/g, '').length > 15) {
    throw createError({ statusCode: 400, statusMessage: 'Please provide a valid name and phone number.' })
  }
  return clean
}

export async function sendBoardUpRequest(event: H3Event, request: BoardUpRequest) {
  return sendSiteMail(event, '[Emergency Board-Up] New Service Request', [
    `Name: ${request.name}`,
    `Property address: ${request.address}`,
    `Phone: ${request.phone}`,
    'Property situation:',
    request.situation,
    `Source: ${boardUp.canonical}`,
  ])
}

export async function sendSiteMail(event: H3Event, subject: string, lines: string[]) {
  const settings = boardUpMailSettings(event)
  const local = ['127.0.0.1', '::1', 'localhost'].includes(settings.host)
  const transport = createTransport({
    host: settings.host,
    port: settings.port,
    secure: settings.secure,
    requireTLS: !settings.secure && !local,
    auth: { user: settings.user, pass: settings.password },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
    disableFileAccess: true,
    disableUrlAccess: true,
    logger: false,
    debug: false,
  })
  try {
    const info = await transport.sendMail({
      from: { name: 'Green Point Restoration', address: settings.from },
      to: settings.to,
      subject,
      text: [subject, `Received: ${new Date().toISOString()}`, '', ...lines].join('\n'),
    })
    if (!info.accepted?.length || info.rejected?.length) throw new Error('Mail recipient not accepted')
  } catch {
    // Never return credentials, SMTP errors, or submitted personal details to the browser.
    throw createError({ statusCode: 502, statusMessage: `Request could not be sent. Please call ${boardUp.phone}.` })
  } finally {
    transport.close()
  }
}
