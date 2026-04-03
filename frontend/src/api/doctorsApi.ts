import { api } from './http'
import { ENDPOINTS } from './endpoints'
import { BACKEND_DOCTORS_APPOINTMENTS } from './apiMode'
import { mockGetDoctorById, mockListDoctors } from './mock/mockDoctorsApi'
import type { Doctor } from '../types/domain'

export async function listDoctors(options?: {
  specialization?: string
}): Promise<Doctor[]> {
  if (!BACKEND_DOCTORS_APPOINTMENTS) {
    return mockListDoctors(options)
  }
  try {
    const res = await api.get(ENDPOINTS.doctors.root, {
      params: {
        ...(options?.specialization ? { specialization: options.specialization } : {}),
      },
    })

    const data = res.data
    const doctors = data?.doctors ?? data?.data ?? data
    return Array.isArray(doctors) ? doctors : []
  } catch (err) {
    // Backend not available yet -> keep UI working with static data.
    console.warn('Backend doctors API failed, falling back to mock.', err)
    return mockListDoctors(options)
  }
}

export async function getDoctorById(doctorId: string): Promise<Doctor | null> {
  if (!BACKEND_DOCTORS_APPOINTMENTS) {
    return mockGetDoctorById(doctorId)
  }
  try {
    const res = await api.get(ENDPOINTS.doctors.byId(doctorId))
    const data = res.data
    const doctor = data?.doctor ?? data?.data ?? data
    return doctor ? (doctor as Doctor) : null
  } catch (err) {
    console.warn('Backend doctor-by-id failed, falling back to mock.', err)
    return mockGetDoctorById(doctorId)
  }
}

