import { createContext } from 'react'

import type { PatientUser } from '../types/domain'

export type AuthContextValue = {
  token: string | null
  user: PatientUser | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (payload: { email: string; password: string }) => Promise<void>
  signup: (payload: { name: string; email: string; password: string }) => Promise<void>
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)

