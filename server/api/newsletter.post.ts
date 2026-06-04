import { created } from '../utils/response'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  return created({ email: body.email, subscribedAt: new Date().toISOString() }, 'Newsletter subscription received')
})
