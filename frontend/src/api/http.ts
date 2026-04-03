import axios from 'axios'

// Fallback to localhost for smoother local dev.
// Override by setting `VITE_API_BASE_URL` in `frontend/.env`.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080'

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('jwtToken')
  if (token) {
    config.headers = config.headers ?? {}
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export function normalizeApiError(err: unknown): string {
  if (typeof err === 'string') return err
  if (err && typeof err === 'object') {
    const errObj = err as Record<string, unknown>
    const maybeMsg = errObj.message
    if (typeof maybeMsg === 'string') return maybeMsg
    const response = errObj.response
    if (response && typeof response === 'object') {
      const responseObj = response as Record<string, unknown>
      const status = responseObj.status
      const data = responseObj.data

      if (typeof data === 'string') {
        return typeof status === 'number' ? `${data} (HTTP ${status})` : data
      }

      if (data && typeof data === 'object') {
        const dataObj = data as Record<string, unknown>
        const serverMessage =
          dataObj.message ?? dataObj.error ?? dataObj.detail ?? dataObj.details

        if (typeof serverMessage === 'string') {
          return typeof status === 'number' ? `${serverMessage} (HTTP ${status})` : serverMessage
        }

        const errors = dataObj.errors
        if (Array.isArray(errors) && errors[0] && typeof errors[0] === 'object') {
          const firstErr = errors[0] as Record<string, unknown>
          const msg = firstErr.msg ?? firstErr.message
          if (typeof msg === 'string') return msg
        }
      }
    }
  }

  return 'Something went wrong. Please try again.'
}

