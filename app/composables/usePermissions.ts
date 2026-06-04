import { hasPermission } from '~/utils/permissions'

export function usePermissions() {
  const auth = useAuthStore()
  return {
    can: (permission: string) => hasPermission(auth.user, permission)
  }
}
