import { created } from '../utils/response'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  return created({ ...body, receivedAt: new Date().toISOString() }, 'Contact message received')
})
