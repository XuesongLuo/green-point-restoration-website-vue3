import { boardUpMailAvailable, limitBoardUpRequests, sendBoardUpRequest, validateBoardUpRequest } from '../utils/board-up'
import { boardUp } from '../../app/data/board-up'

export default defineEventHandler(async event => {
  setHeader(event, 'Cache-Control', 'no-store')
  const origin = getHeader(event, 'origin')
  if (origin) {
    let valid = false
    const trustProxy = process.env.GREENPOINT_IIS_PROXY === '1' && event.node.req.socket.remoteAddress === '127.0.0.1'
    try { valid = new URL(origin).host === getRequestURL(event, { xForwardedHost: trustProxy }).host } catch { /* invalid origin */ }
    if (!valid) throw createError({ statusCode: 403, statusMessage: 'Invalid request origin.' })
  }
  if (!getHeader(event, 'content-type')?.toLowerCase().startsWith('application/json')) throw createError({ statusCode: 415, statusMessage: 'JSON requests required.' })
  if (Number(getHeader(event, 'content-length')) > 16_384) throw createError({ statusCode: 413, statusMessage: 'Request too large.' })
  if (!boardUpMailAvailable(event)) throw createError({ statusCode: 503, statusMessage: `Online requests are currently unavailable. Please call ${boardUp.phone}.` })
  limitBoardUpRequests(event)
  const raw = await readRawBody(event)
  if (!raw || Buffer.byteLength(raw, 'utf8') > 16_384) throw createError({ statusCode: 413, statusMessage: 'Request too large.' })
  let body: unknown
  try { body = JSON.parse(raw) } catch { throw createError({ statusCode: 400, statusMessage: 'Invalid service request.' }) }
  const request = validateBoardUpRequest(body)
  await sendBoardUpRequest(event, request)
  return { ok: true }
})
