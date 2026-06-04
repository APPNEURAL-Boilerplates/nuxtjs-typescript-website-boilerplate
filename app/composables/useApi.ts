import type { ApiResponse } from '~/types/api'

export function useApi() {
  const config = useRuntimeConfig()

  function request<T>(path: string, options = {}) {
    return $fetch<ApiResponse<T>>(path, {
      baseURL: config.public.apiBaseUrl,
      ...options
    })
  }

  return { request }
}
