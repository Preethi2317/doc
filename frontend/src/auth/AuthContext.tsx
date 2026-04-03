import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { toast } from 'react-toastify'

import { login as loginApi, signup as signupApi } from '../api/authApi'
import { normalizeApiError } from '../api/http'
import type { PatientUser } from '../types/domain'
import { AuthContext, type AuthContextValue } from './AuthContextStore'

const TOKEN_KEY = 'jwtToken'
const USER_KEY = 'authUser'

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null
  return value as Record<string, unknown>
}

function parseUser(raw: unknown): PatientUser | null {
  if (!raw) return null
  const obj = asRecord(raw)
  const profile = asRecord((obj?.profile as unknown) ?? undefined)

  const name =
    (obj?.name as unknown) ??
    (obj?.fullName as unknown) ??
    (obj?.username as unknown) ??
    (obj?.userName as unknown) ??
    (profile?.name as unknown)

  const email = (obj?.email as unknown) ?? (profile?.email as unknown)
  const id = (obj?.id as unknown) ?? (obj?._id as unknown) ?? (obj?.userId as unknown)

  if (typeof name !== 'string' || !name.trim()) return null
  return { id: id ? String(id) : undefined, name, email: typeof email === 'string' ? email : undefined }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null)
  const [user, setUser] = useState<PatientUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const storedToken = localStorage.getItem(TOKEN_KEY)
    const storedUserRaw = localStorage.getItem(USER_KEY)

    if (storedToken) setToken(storedToken)

    if (storedUserRaw) {
      try {
        const parsed = JSON.parse(storedUserRaw)
        const parsedUser = parseUser(parsed)
        if (parsedUser) setUser(parsedUser)
      } catch {
        // Ignore malformed user payload
      }
    }

    setIsLoading(false)
  }, [])

  const value = useMemo<AuthContextValue>(() => {
    return {
      token,
      user,
      isAuthenticated: !!token,
      isLoading,
      login: async ({ email, password }) => {
        setIsLoading(true)
        try {
          const data = await loginApi({ email, password })
          const dataTop = asRecord(data)
          const dataNested = asRecord(dataTop?.data)

          const nextToken =
            (typeof dataTop?.token === 'string' ? dataTop.token : undefined) ??
            (typeof dataTop?.accessToken === 'string' ? dataTop.accessToken : undefined) ??
            (typeof dataTop?.jwt === 'string' ? dataTop.jwt : undefined) ??
            (typeof dataNested?.token === 'string' ? dataNested.token : undefined) ??
            (typeof dataNested?.accessToken === 'string' ? dataNested.accessToken : undefined)

          if (typeof nextToken !== 'string' || !nextToken.trim()) {
            throw new Error('Login succeeded but no token was returned.')
          }

          const parsedUser = parseUser(
            dataTop?.user ?? dataNested?.user ?? dataTop?.profile ?? dataNested?.profile
          )

          localStorage.setItem(TOKEN_KEY, nextToken)
          if (parsedUser) localStorage.setItem(USER_KEY, JSON.stringify(parsedUser))

          setToken(nextToken)
          setUser(parsedUser)
          toast.success('Logged in successfully')
        } catch (err) {
          toast.error(normalizeApiError(err))
          throw err
        } finally {
          setIsLoading(false)
        }
      },
      signup: async ({ name, email, password }) => {
        setIsLoading(true)
        try {
          const data = await signupApi({ name, email, password })
          const dataTop = asRecord(data)
          const dataNested = asRecord(dataTop?.data)

          const nextToken =
            (typeof dataTop?.token === 'string' ? dataTop.token : undefined) ??
            (typeof dataTop?.accessToken === 'string' ? dataTop.accessToken : undefined) ??
            (typeof dataTop?.jwt === 'string' ? dataTop.jwt : undefined) ??
            (typeof dataNested?.token === 'string' ? dataNested.token : undefined) ??
            (typeof dataNested?.accessToken === 'string'
              ? dataNested.accessToken
              : undefined)

          if (typeof nextToken === 'string' && nextToken.trim()) {
            const parsedUser = parseUser(
              dataTop?.user ?? dataNested?.user ?? dataTop?.profile ?? dataNested?.profile
            )
            localStorage.setItem(TOKEN_KEY, nextToken)
            if (parsedUser) localStorage.setItem(USER_KEY, JSON.stringify(parsedUser))
            setToken(nextToken)
            setUser(parsedUser)
            toast.success('Account created')
            return
          }

          // Some backends return created user but not token.
          toast.success('Account created. Please sign in.')
        } catch (err) {
          toast.error(normalizeApiError(err))
          throw err
        } finally {
          setIsLoading(false)
        }
      },
      logout: () => {
        localStorage.removeItem(TOKEN_KEY)
        localStorage.removeItem(USER_KEY)
        setToken(null)
        setUser(null)
        toast.success('Logged out')
      },
    }
  }, [isLoading, token, user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

