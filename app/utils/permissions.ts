import type { User } from '~/types/user'

export const permissions = {
  adminAccess: 'admin:access',
  manageUsers: 'admin:users',
  manageContent: 'admin:content',
  viewBilling: 'billing:view'
} as const

export function hasPermission(user: User | null, permission: string) {
  return Boolean(user?.permissions.includes(permission) || user?.role === 'admin')
}
