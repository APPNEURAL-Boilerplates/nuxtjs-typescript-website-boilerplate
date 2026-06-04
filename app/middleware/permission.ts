import { hasPermission } from '~/utils/permissions'

export default defineNuxtRouteMiddleware((to) => {
  const auth = useAuthStore()
  const requiredPermission = String(to.meta.permission || '')
  if (requiredPermission && !hasPermission(auth.user, requiredPermission)) return navigateTo('/dashboard')
})
