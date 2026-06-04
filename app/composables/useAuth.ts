export function useAuth() {
  const auth = useAuthStore()
  return {
    user: computed(() => auth.user),
    isAuthenticated: computed(() => auth.isAuthenticated),
    login: auth.login,
    logout: auth.logout
  }
}
