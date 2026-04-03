import type { Doctor } from '../../types/domain'
import { MOCK_DOCTORS } from './mockData'

export async function mockListDoctors(options?: { specialization?: string }): Promise<Doctor[]> {
  const q = options?.specialization?.trim().toLowerCase() ?? ''
  if (!q) return MOCK_DOCTORS
  return MOCK_DOCTORS.filter((d) => d.specialization.toLowerCase().includes(q))
}

export async function mockGetDoctorById(doctorId: string): Promise<Doctor | null> {
  const found = MOCK_DOCTORS.find((d) => d.id === doctorId)
  return found ?? null
}

