import { useContext } from 'react'

import { AuthContext } from './AuthContextStore'
import type { AuthContextValue } from './AuthContextStore'

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}

