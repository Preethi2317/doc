import { api } from './http'
import { ENDPOINTS } from './endpoints'
import { BACKEND_DOCTORS_APPOINTMENTS } from './apiMode'
import { mockCancelAppointment, mockCreateAppointment, mockListAppointments } from './mock/mockAppointmentsApi'
import type { Appointment } from '../types/domain'

type CreateAppointmentPayload = {
  doctorId: string
  date: string // YYYY-MM-DD
  time: string // HH:mm
}

export async function createAppointment(payload: CreateAppointmentPayload): Promise<unknown> {
  if (!BACKEND_DOCTORS_APPOINTMENTS) {
    return mockCreateAppointment(payload)
  }
  try {
    const res = await api.post(ENDPOINTS.appointments.root, payload)
    return res.data
  } catch (err) {
    console.warn('Backend create appointment failed, falling back to mock.', err)
    return mockCreateAppointment(payload)
  }
}

export async function listAppointments(): Promise<Appointment[]> {
  if (!BACKEND_DOCTORS_APPOINTMENTS) {
    return mockListAppointments()
  }
  try {
    const res = await api.get(ENDPOINTS.appointments.root)
    const data = res.data
    const appointments = data?.appointments ?? data?.data ?? data
    return Array.isArray(appointments) ? appointments : []
  } catch (err) {
    console.warn('Backend list appointments failed, falling back to mock.', err)
    return mockListAppointments()
  }
}

export async function cancelAppointment(appointmentId: string): Promise<unknown> {
  if (!BACKEND_DOCTORS_APPOINTMENTS) {
    return mockCancelAppointment(appointmentId)
  }
  try {
    const res = await api.delete(ENDPOINTS.appointments.byId(appointmentId))
    return res.data
  } catch (err) {
    console.warn('Backend cancel appointment failed, falling back to mock.', err)
    return mockCancelAppointment(appointmentId)
  }
}

