export default defineNuxtRouteMiddleware(() => {
  const auth = useAuthStore()
  if (!auth.isAuthenticated) return navigateTo('/auth/login')
  if (auth.user?.role !== 'admin') return navigateTo('/dashboard')
})
