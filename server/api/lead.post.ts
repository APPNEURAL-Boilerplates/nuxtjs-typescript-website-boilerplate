import { created } from '../utils/response'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  return created({ ...body, id: crypto.randomUUID(), receivedAt: new Date().toISOString() }, 'Lead received')
})
