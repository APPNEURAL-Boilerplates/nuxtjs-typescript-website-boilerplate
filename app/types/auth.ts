import type { User } from './user'

export interface LoginCredentials {
  email: string
  password: string
}

export interface AuthSession {
  token: string
  user: User
}
