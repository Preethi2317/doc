/**
 * Update these paths if your backend uses different routes.
 *
 * Assumed conventions:
 * - POST /auth/login -> { token, user }
 * - POST /auth/signup -> { token, user } (or { user } then login)
 * - GET  /doctors?specialization=...
 * - GET  /doctors/:doctorId
 * - GET  /appointments
 * - POST /appointments -> create booking
 * - DELETE /appointments/:appointmentId -> cancel booking
 */
export const ENDPOINTS = {
  auth: {
    login: '/auth/login',
    signup: '/auth/signup',
  },
  doctors: {
    root: '/doctors',
    byId: (doctorId: string) => `/doctors/${doctorId}`,
  },
  appointments: {
    root: '/appointments',
    byId: (appointmentId: string) => `/appointments/${appointmentId}`,
  },
} as const

