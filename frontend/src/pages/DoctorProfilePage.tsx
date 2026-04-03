import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, CalendarDays, Stethoscope } from 'lucide-react'
import { toast } from 'react-toastify'

import Card from '../components/ui/Card'
import Spinner from '../components/ui/Spinner'
import Stars from '../components/ui/Stars'
import Button from '../components/ui/Button'
import { getDoctorById } from '../api/doctorsApi'
import type { Doctor } from '../types/domain'
import { MOCK_DOCTORS } from '../api/mock/mockData'

export default function DoctorProfilePage() {
  const navigate = useNavigate()
  const params = useParams()
  const doctorId = params.doctorId ?? ''

  const [doctor, setDoctor] = useState<Doctor | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const today = new Date()
  const pad2 = (n: number) => String(n).padStart(2, '0')
  const toISODate = (d: Date) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`
  const timeSlots = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00']

  const quickDoctors = (() => {
    const current = doctor ? [doctor] : []
    const rest = MOCK_DOCTORS.filter((d) => !current.some((c) => c.id === d.id))
    return [...current, ...rest].slice(0, 4)
  })()

  const [quickDoctorId, setQuickDoctorId] = useState<string>(doctor?.id ?? MOCK_DOCTORS[0]?.id ?? '')
  const [quickDate, setQuickDate] = useState<string>(toISODate(today))
  const [quickTime, setQuickTime] = useState<string>(timeSlots[0] ?? '')

  useEffect(() => {
    if (doctor?.id) setQuickDoctorId(doctor.id)
  }, [doctor?.id])

  useEffect(() => {
    let cancelled = false
    async function load() {
      setLoading(true)
      setError(null)
      try {
        const data = await getDoctorById(doctorId)
        if (!cancelled) setDoctor(data)
      } catch (err) {
        const message = err instanceof Error ? err.message : undefined
        if (!cancelled) setError(message ?? 'Failed to load doctor')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    if (doctorId) load()
    return () => {
      cancelled = true
    }
  }, [doctorId])

  if (loading) {
    return (
      <div style={{ display: 'grid', placeItems: 'center', padding: '30px 0' }}>
        <Spinner label="Loading doctor..." />
      </div>
    )
  }

  if (error) {
    return (
      <Card>
        <div className="cardInner">
          <div style={{ fontWeight: 1000 }}>Couldn&apos;t load doctor profile</div>
          <div className="muted" style={{ marginTop: 6, fontWeight: 750 }}>{error}</div>
          <div className="row" style={{ marginTop: 16, flexWrap: 'wrap' }}>
            <Button variant="ghost" onClick={() => navigate('/doctors')}>
              <ArrowLeft size={18} />
              Back to Doctors
            </Button>
          </div>
        </div>
      </Card>
    )
  }

  if (!doctor) {
    return (
      <Card>
        <div className="cardInner">
          <div style={{ fontWeight: 1000 }}>Doctor not found</div>
          <div className="muted" style={{ marginTop: 6, fontWeight: 750 }}>Please try again.</div>
          <div className="row" style={{ marginTop: 16 }}>
            <Button variant="ghost" onClick={() => navigate('/doctors')}>
              <ArrowLeft size={18} />
              Back to Doctors
            </Button>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <div className="grid" style={{ gap: 16 }}>
      <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <div className="row" style={{ gap: 10 }}>
          <button
            type="button"
            className="btn btnGhost"
            onClick={() => navigate('/doctors')}
            style={{ padding: '9px 12px' }}
          >
            <ArrowLeft size={18} />
            Back
          </button>
        </div>
        <div className="muted" style={{ fontWeight: 800, fontSize: 13 }}>
          Profile
        </div>
      </div>

      <div className="heroGrid">
        <Card>
          <div className="cardInner">
            <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 1000, fontSize: 22, letterSpacing: '-0.4px' }}>
                  {doctor.name}
                </div>
                <div className="muted" style={{ fontWeight: 800, marginTop: 6 }}>{doctor.specialization}</div>
                <div className="row" style={{ marginTop: 10, gap: 10, flexWrap: 'wrap' }}>
                  <div className="featureItem" style={{ margin: 0, padding: 12 }}>
                    <div className="muted" style={{ fontWeight: 850, fontSize: 12 }}>Experience</div>
                    <div style={{ fontWeight: 1000 }}>{doctor.experienceYears ?? '—'} yrs</div>
                  </div>
                  <div className="featureItem" style={{ margin: 0, padding: 12 }}>
                    <div className="muted" style={{ fontWeight: 850, fontSize: 12 }}>Rating</div>
                    <div style={{ marginTop: 6 }}>
                      <Stars rating={doctor.rating} />
                    </div>
                  </div>
                </div>

                {doctor.hospital ? (
                  <div className="row" style={{ marginTop: 12, gap: 10 }}>
                    <Stethoscope size={18} color="#0b5ed7" />
                    <div className="muted" style={{ fontWeight: 850 }}>{doctor.hospital}</div>
                  </div>
                ) : null}
              </div>
            </div>

            {doctor.about ? (
              <div style={{ marginTop: 16 }}>
                <div className="label">About</div>
                <div style={{ marginTop: 8, color: 'rgba(15,23,42,0.9)', fontWeight: 720, lineHeight: 1.6 }}>
                  {doctor.about}
                </div>
              </div>
            ) : null}
          </div>
        </Card>

        <Card className="hoverLift" style={{ height: 'fit-content' }}>
          <div className="cardInner">
            <div style={{ fontWeight: 1000, fontSize: 16 }}>Consultation details</div>

            <div style={{ marginTop: 12 }}>
              <div className="muted" style={{ fontWeight: 850, fontSize: 12 }}>Consultation fee</div>
              <div style={{ fontWeight: 1100, fontSize: 30, letterSpacing: '-0.6px', marginTop: 6, color: '#083e98' }}>
                {typeof doctor.fee === 'number' ? `₹${doctor.fee}` : '—'}
              </div>
              <div className="muted" style={{ fontWeight: 800, fontSize: 12, marginTop: 6 }}>
                Fees may vary based on consultation type.
              </div>
            </div>

            <div className="row" style={{ marginTop: 16, flexWrap: 'wrap' }}>
              <Button
                variant="primary"
                onClick={() => navigate(`/book?doctorId=${encodeURIComponent(doctor.id)}`)}
              >
                <CalendarDays size={18} />
                Book Appointment
              </Button>
            </div>

            <div className="grid" style={{ marginTop: 18, gap: 10 }}>
              <div className="featureItem" style={{ margin: 0 }}>
                <div className="muted" style={{ fontWeight: 900, fontSize: 12 }}>What you get</div>
                <div style={{ fontWeight: 900, marginTop: 6 }}>Time-slot booking + instant confirmation.</div>
              </div>
              <div className="featureItem" style={{ margin: 0 }}>
                <div className="muted" style={{ fontWeight: 900, fontSize: 12 }}>Manage</div>
                <div style={{ fontWeight: 900, marginTop: 6 }}>View upcoming/past visits and cancel anytime.</div>
              </div>
            </div>
          </div>
        </Card>

        <Card className="hoverLift">
          <div className="cardInner">
            <div style={{ fontWeight: 1000, fontSize: 16 }}>Quick Booking</div>
            <div className="muted" style={{ fontWeight: 750, fontSize: 13, marginTop: 6 }}>
              Sample doctors + time slots to preview the flow.
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (!quickDoctorId) {
                  toast.error('Please select a doctor')
                  return
                }
                if (!quickDate) {
                  toast.error('Please select a date')
                  return
                }
                if (!quickTime) {
                  toast.error('Please select a time slot')
                  return
                }

                navigate(
                  `/book?doctorId=${encodeURIComponent(quickDoctorId)}&date=${encodeURIComponent(quickDate)}&time=${encodeURIComponent(
                    quickTime
                  )}`
                )
              }}
              className="grid"
              style={{ gap: 14, marginTop: 14 }}
            >
              <div className="field">
                <label className="label">Doctor</label>
                <select
                  className="input"
                  value={quickDoctorId}
                  onChange={(e) => setQuickDoctorId(e.target.value)}
                >
                  {quickDoctors.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} - {d.specialization}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div className="field">
                  <label className="label">Date</label>
                  <input
                    className="input"
                    type="date"
                    value={quickDate}
                    min={toISODate(new Date())}
                    onChange={(e) => setQuickDate(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label className="label">Time</label>
                  <select
                    className="input"
                    value={quickTime}
                    onChange={(e) => setQuickTime(e.target.value)}
                  >
                    {timeSlots.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
                <Button variant="primary" type="submit">
                  <CalendarDays size={18} />
                  Book Now
                </Button>

                <Button variant="ghost" type="button" onClick={() => navigate(`/book?doctorId=${encodeURIComponent(doctor.id)}`)}>
                  Full Booking Page
                </Button>
              </div>
            </form>
          </div>
        </Card>
      </div>
    </div>
  )
}

