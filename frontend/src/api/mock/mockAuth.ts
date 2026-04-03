import { makeMockUser } from './mockData'
import { getMockUsers, setMockUsers } from './mockStore'

type LoginPayload = { email: string; password: string }
type SignupPayload = { name: string; email: string; password: string }

type MockAuthResponse = {
  token: string
  user: { id?: string; name: string; email?: string }
}

function makeToken() {
  return `mock-jwt-${Date.now()}`
}

/**
 * Mock authentication:
 * - Stores users in localStorage
 * - Ignores password strength/verification for demo purposes
 */
export async function mockLogin(payload: LoginPayload): Promise<MockAuthResponse> {
  const users = getMockUsers()
  const normalizedEmail = payload.email.trim().toLowerCase()
  const existing = users.find((u) => (u.email ?? '').toLowerCase() === normalizedEmail)

  // For "all users" demo mode: auto-create a mock user if it doesn't exist.
  if (!existing) {
    const emailPrefix = normalizedEmail.split('@')[0] ?? normalizedEmail
    const niceName =
      emailPrefix
        .split(/[._-]/g)
        .filter(Boolean)
        .map((p) => p.slice(0, 1).toUpperCase() + p.slice(1))
        .join(' ') || 'Patient'

    const newUser = makeMockUser({ name: niceName, email: payload.email.trim(), id: undefined })
    setMockUsers([...users, newUser])
    return { token: makeToken(), user: newUser }
  }

  return {
    token: makeToken(),
    user: makeMockUser(existing),
  }
}

export async function mockSignup(payload: SignupPayload): Promise<MockAuthResponse> {
  const users = getMockUsers()
  const emailLower = payload.email.trim().toLowerCase()

  const existing = users.find((u) => u.email?.toLowerCase() === emailLower)
  // For demo convenience: allow signup even if the user already exists.
  // We'll treat it as a successful signup and return a token.
  if (existing) {
    const updated = makeMockUser({
      id: existing.id,
      name: payload.name.trim(),
      email: payload.email.trim(),
    })
    setMockUsers(users.map((u) => (u.id === existing.id ? updated : u)))
    return { token: makeToken(), user: updated }
  }

  const newUser = makeMockUser({ name: payload.name.trim(), email: payload.email.trim(), id: undefined })
  setMockUsers([...users, newUser])

  return {
    token: makeToken(),
    user: newUser,
  }
}

