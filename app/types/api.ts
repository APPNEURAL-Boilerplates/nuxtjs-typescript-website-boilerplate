export interface ApiResponse<T = unknown> {
  ok: boolean
  data?: T
  message?: string
  errors?: Record<string, string>
}
