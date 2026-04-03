import type { Appointment, PatientUser } from '../../types/domain'
import { MOCK_DOCTORS } from './mockData'

const USERS_KEY = 'mockUsers'
const APPOINTMENTS_KEY = 'mockAppointments'

function safeParse<T>(raw: string | null): T | null {
  if (!raw) return null
  try {
    return JSON.parse(raw) as T
  } catch {
    return null
  }
}

export function getMockUsers(): PatientUser[] {
  const parsed = safeParse<PatientUser[]>(localStorage.getItem(USERS_KEY))
  return Array.isArray(parsed) ? parsed : []
}

export function setMockUsers(users: PatientUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function getMockAppointments(): Appointment[] {
  const parsed = safeParse<Appointment[]>(localStorage.getItem(APPOINTMENTS_KEY))
  if (Array.isArray(parsed) && parsed.length > 0) return parsed

  // Seed demo appointments so the dashboard shows content immediately.
  const now = new Date()

  const pad2 = (n: number) => String(n).padStart(2, '0')
  const toYYYYMMDD = (d: Date) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`
  const toHHmm = (d: Date) => `${pad2(d.getHours())}:${pad2(d.getMinutes())}`

  const upcomingAt = new Date(now)
  upcomingAt.setDate(upcomingAt.getDate() + 1)
  upcomingAt.setHours(10, 0, 0, 0)

  const pastAt = new Date(now)
  pastAt.setDate(pastAt.getDate() - 2)
  pastAt.setHours(15, 30, 0, 0)

  const doctorUpcoming = MOCK_DOCTORS[0]
  const doctorPast = MOCK_DOCTORS[1] ?? MOCK_DOCTORS[0]

  const seeded: Appointment[] = [
    {
      id: 'apt-seed-upcoming',
      doctorId: doctorUpcoming?.id,
      doctorName: doctorUpcoming?.name,
      specialization: doctorUpcoming?.specialization,
      fee: doctorUpcoming?.fee,
      date: toYYYYMMDD(upcomingAt),
      time: toHHmm(upcomingAt),
      dateTime: upcomingAt.toISOString(),
      status: 'upcoming',
    },
    {
      id: 'apt-seed-past',
      doctorId: doctorPast?.id,
      doctorName: doctorPast?.name,
      specialization: doctorPast?.specialization,
      fee: doctorPast?.fee,
      date: toYYYYMMDD(pastAt),
      time: toHHmm(pastAt),
      dateTime: pastAt.toISOString(),
      status: 'past',
    },
  ]

  localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(seeded))
  return seeded
}

export function setMockAppointments(appointments: Appointment[]) {
  localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(appointments))
}

