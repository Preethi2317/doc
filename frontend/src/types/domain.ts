export type Doctor = {
  id: string
  name: string
  specialization: string
  experienceYears?: number
  rating?: number
  fee?: number
  hospital?: string
  about?: string
}

export type Appointment = {
  id: string
  doctorId?: string
  doctorName?: string
  specialization?: string
  fee?: number
  /**
   * ISO date-time string (if the backend provides it).
   * Example: "2026-04-03T10:30:00.000Z"
   */
  dateTime?: string
  /**
   * Date part (YYYY-MM-DD)
   */
  date?: string
  /**
   * Time part (HH:mm)
   */
  time?: string
  status?: 'upcoming' | 'past' | string
}

export type PatientUser = {
  id?: string
  name: string
  email?: string
}

