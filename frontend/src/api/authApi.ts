import { api } from './http'
import { ENDPOINTS } from './endpoints'
import { USE_MOCK_AUTH_API } from './apiMode'
import { mockLogin, mockSignup } from './mock/mockAuth'

type LoginPayload = {
  email: string
  password: string
}

type SignupPayload = {
  name: string
  email: string
  password: string
}

export async function login(payload: LoginPayload): Promise<unknown> {
  if (USE_MOCK_AUTH_API) {
    return mockLogin(payload)
  }
  const res = await api.post(ENDPOINTS.auth.login, payload)
  return res.data
}

export async function signup(payload: SignupPayload): Promise<unknown> {
  if (USE_MOCK_AUTH_API) {
    return mockSignup(payload)
  }
  const res = await api.post(ENDPOINTS.auth.signup, payload)
  return res.data
}

