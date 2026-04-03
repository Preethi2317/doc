import type { Appointment, Doctor, PatientUser } from '../../types/domain'

export const MOCK_DOCTORS: Doctor[] = [
  {
    id: 'doc-1',
    name: 'Dr. Preethi Menon',
    specialization: 'Cardiology',
    experienceYears: 12,
    rating: 4.7,
    fee: 799,
    hospital: 'City Heart Centre',
    about:
      'Board-certified cardiologist focused on preventive care and patient-friendly treatment plans.',
  },
  {
    id: 'doc-2',
    name: 'Dr. Arjun Rao',
    specialization: 'Dermatology',
    experienceYears: 9,
    rating: 4.5,
    fee: 599,
    hospital: 'Skin & Derm Clinic',
    about:
      'Specialist in medical dermatology and cosmetic treatments with an emphasis on evidence-based care.',
  },
  {
    id: 'doc-3',
    name: 'Dr. Kavya Iyer',
    specialization: 'Pediatrics',
    experienceYears: 11,
    rating: 4.8,
    fee: 649,
    hospital: 'Children’s Health Hospital',
    about:
      'Warm, child-first pediatric care for routine visits, growth monitoring, and chronic concerns.',
  },
  {
    id: 'doc-4',
    name: 'Dr. Suresh Nair',
    specialization: 'Orthopedics',
    experienceYears: 14,
    rating: 4.6,
    fee: 899,
    hospital: 'OrthoCare Specialty',
    about:
      'Orthopedic surgeon specializing in joint care, sports injuries, and long-term mobility planning.',
  },
  {
    id: 'doc-5',
    name: 'Dr. Nandini Sharma',
    specialization: 'General Medicine',
    experienceYears: 8,
    rating: 4.4,
    fee: 499,
    hospital: 'Apollo Primary Care',
    about:
      'Comprehensive primary care for adults and families with timely referrals when needed.',
  },
]

export const MOCK_APPOINTMENT_STATUSES = ['upcoming', 'past'] as const

export type MockAppointmentStore = Appointment[]

export type MockUserStore = PatientUser[]

export function makeMockUser(user: PatientUser): PatientUser {
  return { ...user, id: user.id ?? `user-${Math.random().toString(16).slice(2)}` }
}

