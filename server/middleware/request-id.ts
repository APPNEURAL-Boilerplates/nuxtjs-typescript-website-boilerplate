export default defineEventHandler((event) => {
  event.context.requestId = getHeader(event, 'x-request-id') || crypto.randomUUID()
})
