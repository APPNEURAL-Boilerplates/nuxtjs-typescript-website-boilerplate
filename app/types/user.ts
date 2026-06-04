export type UserRole = 'guest' | 'user' | 'admin'

export interface User {
  id: string
  name: string
  email: string
  avatarUrl?: string
  role: UserRole
  permissions: string[]
}
