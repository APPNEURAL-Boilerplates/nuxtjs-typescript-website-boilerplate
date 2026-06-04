import { ok } from '../utils/response'

export default defineEventHandler(() => ok({ status: 'healthy', timestamp: new Date().toISOString() }))
