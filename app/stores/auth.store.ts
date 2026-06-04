import type { LoginCredentials } from '~/types/auth'
import type { User } from '~/types/user'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const token = ref<string | null>(null)
  const isAuthenticated = computed(() => Boolean(token.value && user.value))

  async function login(credentials: LoginCredentials) {
    token.value = 'demo-token'
    user.value = {
      id: 'usr_demo',
      name: credentials.email.split('@')[0] || 'Demo User',
      email: credentials.email,
      role: 'admin',
      permissions: ['admin:access', 'admin:users', 'admin:content', 'billing:view']
    }
  }

  function logout() {
    token.value = null
    user.value = null
  }

  return { user, token, isAuthenticated, login, logout }
})
