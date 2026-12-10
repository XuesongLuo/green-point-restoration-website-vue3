import { boardUpMailAvailable } from '../../utils/board-up'

export default defineEventHandler(event => {
  setHeader(event, 'Cache-Control', 'no-store')
  return { available: boardUpMailAvailable(event) }
})
