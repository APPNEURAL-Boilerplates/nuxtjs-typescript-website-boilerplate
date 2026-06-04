export function ok<T>(data: T, message = 'OK') {
  return { ok: true, data, message }
}

export function created<T>(data: T, message = 'Created') {
  return { ok: true, data, message }
}
