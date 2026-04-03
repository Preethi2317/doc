import type { Appointment } from '../../types/domain'
import { getMockAppointments, setMockAppointments } from './mockStore'
import { MOCK_DOCTORS } from './mockData'

function toISO(date: string, time: string) {
  // Input: date YYYY-MM-DD and time HH:mm
  const d = new Date(`${date}T${time}:00`)
  if (Number.isNaN(d.getTime())) return undefined
  return d.toISOString()
}

export async function mockListAppointments(): Promise<Appointment[]> {
  return getMockAppointments()
}

export async function mockCreateAppointment(payload: {
  doctorId: string
  date: string
  time: string
}): Promise<unknown> {
  const appointments = getMockAppointments()

  const iso = toISO(payload.date, payload.time)
  if (!iso) throw new Error('Invalid date/time selection')

  const doctor = MOCK_DOCTORS.find((d) => d.id === payload.doctorId)

  const created: Appointment = {
    id: `apt-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    doctorId: payload.doctorId,
    doctorName: doctor?.name,
    specialization: doctor?.specialization,
    fee: doctor?.fee,
    date: payload.date,
    time: payload.time,
    dateTime: iso,
    status: iso ? 'upcoming' : 'past',
  }

  // Very basic conflict prevention: don't allow two appointments at same slot.
  const conflict = appointments.some((a) => a.dateTime === created.dateTime && a.doctorId === created.doctorId)
  if (conflict) throw new Error('That time slot is already booked')

  const next = [created, ...appointments]
  setMockAppointments(next)
  return created
}

export async function mockCancelAppointment(appointmentId: string): Promise<unknown> {
  const appointments = getMockAppointments()
  const next = appointments.filter((a) => a.id !== appointmentId)
  setMockAppointments(next)
  return { ok: true }
}

