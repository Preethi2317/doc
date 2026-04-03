import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { CalendarDays, UserRound } from 'lucide-react'
import { toast } from 'react-toastify'

import { listDoctors } from '../api/doctorsApi'
import { createAppointment } from '../api/appointmentsApi'
import type { Doctor } from '../types/domain'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Spinner from '../components/ui/Spinner'
import Stars from '../components/ui/Stars'

function pad2(n: number) {
  return String(n).padStart(2, '0')
}

function toISODate(d: Date) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`
}

function addMinutes(time: { h: number; m: number }, minutes: number) {
  const total = time.h * 60 + time.m + minutes
  const h = Math.floor(total / 60)
  const m = total % 60
  return { h, m }
}

function generateTimeSlots(startHHmm: string, endHHmm: string, stepMinutes: number) {
  const [sh, sm] = startHHmm.split(':').map((x) => Number(x))
  const [eh, em] = endHHmm.split(':').map((x) => Number(x))

  const start = { h: sh, m: sm }
  const endTotal = eh * 60 + em

  let cursor = start
  const slots: string[] = []
  while (cursor.h * 60 + cursor.m <= endTotal) {
    slots.push(`${pad2(cursor.h)}:${pad2(cursor.m)}`)
    cursor = addMinutes(cursor, stepMinutes)
  }
  return slots
}

export default function AppointmentBookingPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const preselectedDoctorId = searchParams.get('doctorId')
  const preselectedDate = searchParams.get('date')
  const preselectedTime = searchParams.get('time')

  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [loadingDoctors, setLoadingDoctors] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const today = useMemo(() => toISODate(new Date()), [])
  const timeSlots = useMemo(() => generateTimeSlots('09:00', '17:30', 30), [])

  const initialDate = useMemo(() => {
    if (!preselectedDate) return today
    const selectedTime = new Date(preselectedDate + 'T00:00:00').getTime()
    const minTime = new Date(today + 'T00:00:00').getTime()
    return selectedTime >= minTime ? preselectedDate : today
  }, [preselectedDate, today])

  const initialTime = useMemo(() => {
    if (!preselectedTime) return ''
    return timeSlots.includes(preselectedTime) ? preselectedTime : ''
  }, [preselectedTime, timeSlots])

  const [doctorId, setDoctorId] = useState<string>(preselectedDoctorId ?? '')
  const [date, setDate] = useState<string>(initialDate)
  const [time, setTime] = useState<string>(initialTime)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function loadDoctors() {
      setLoadingDoctors(true)
      setError(null)
      try {
        const data = await listDoctors()
        if (cancelled) return
        setDoctors(data)
      } catch (err) {
        const message = err instanceof Error ? err.message : undefined
        if (!cancelled) setError(message ?? 'Failed to load doctors')
      } finally {
        if (!cancelled) setLoadingDoctors(false)
      }
    }

    loadDoctors()
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    // If doctorId comes from URL query, try to keep it as default selection.
    if (preselectedDoctorId && preselectedDoctorId !== doctorId) setDoctorId(preselectedDoctorId)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preselectedDoctorId])

  useEffect(() => {
    setDate(initialDate)
    setTime(initialTime)
  }, [initialDate, initialTime])

  useEffect(() => {
    if (!doctorId && doctors.length > 0) {
      setDoctorId(doctors[0]?.id ?? '')
    }
  }, [doctorId, doctors])

  const selectedDoctor = doctors.find((d) => d.id === doctorId) ?? null

  const validation = useMemo(() => {
    const selectedDateOk = date.trim().length > 0 && new Date(date + 'T00:00:00').getTime() >= new Date(today + 'T00:00:00').getTime()
    const timeOk = time.trim().length > 0 && timeSlots.includes(time)
    const formOk = !!doctorId && selectedDateOk && timeOk
    return {
      formOk,
      selectedDateOk,
      timeOk,
      dateError: date.trim().length === 0 ? 'Please select a date' : selectedDateOk ? '' : 'Please select a future date',
      timeError: time.trim().length === 0 ? 'Please select a time slot' : timeOk ? '' : 'Invalid time slot',
      doctorError: doctorId ? '' : 'Please select a doctor',
    }
  }, [date, time, doctorId, today, timeSlots])

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!validation.formOk) {
      toast.error(validation.dateError || validation.timeError || validation.doctorError)
      return
    }

    if (!doctorId) return

    setSubmitting(true)
    try {
      await createAppointment({ doctorId, date, time })
      toast.success('Appointment booked successfully')
      navigate('/appointments', { replace: true })
    } catch (err) {
      const message = err instanceof Error ? err.message : undefined
      toast.error(message ?? 'Unable to book appointment')
    } finally {
      setSubmitting(false)
    }
  }

  if (loadingDoctors) {
    return (
      <div style={{ display: 'grid', placeItems: 'center', padding: '30px 0' }} className="page">
        <Spinner label="Loading doctors..." />
      </div>
    )
  }

  return (
    <div className="grid" style={{ gap: 16 }}>
      <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <div className="row" style={{ gap: 10 }}>
          <CalendarDays size={20} color="#0b5ed7" />
          <div>
            <div style={{ fontWeight: 1000, fontSize: 20, letterSpacing: '-0.3px' }}>Book Appointment</div>
            <div className="muted" style={{ fontWeight: 750, fontSize: 13 }}>
              Choose a doctor, date, and time slot
            </div>
          </div>
        </div>
      </div>

      {error ? (
        <Card>
          <div className="cardInner">
            <div style={{ fontWeight: 1000 }}>Couldn&apos;t load doctors</div>
            <div className="muted" style={{ marginTop: 6, fontWeight: 750 }}>{error}</div>
          </div>
        </Card>
      ) : null}

      <div className="heroGrid">
        <Card>
          <div className="cardInner">
            <form onSubmit={onSubmit} className="grid" style={{ gap: 14 }}>
              <div className="field">
                <label className="label">Doctor</label>
                <select
                  className="input"
                  value={doctorId}
                  onChange={(e) => setDoctorId(e.target.value)}
                  aria-label="Select doctor"
                >
                  {doctors.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} - {d.specialization}
                    </option>
                  ))}
                </select>
                {validation.doctorError ? <div className="helpError">{validation.doctorError}</div> : null}
              </div>

              <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div className="field">
                  <label className="label">Date</label>
                  <input
                    className="input"
                    type="date"
                    value={date}
                    min={today}
                    onChange={(e) => setDate(e.target.value)}
                  />
                  {!validation.selectedDateOk ? <div className="helpError">{validation.dateError}</div> : null}
                </div>

                <div className="field">
                  <label className="label">Time</label>
                  <select
                    className="input"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                  >
                    <option value="">Select a slot</option>
                    {timeSlots.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  {!validation.timeOk ? <div className="helpError">{validation.timeError}</div> : null}
                </div>
              </div>

              <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', marginTop: 4 }}>
                <Button
                  variant="primary"
                  type="submit"
                  disabled={!validation.formOk || submitting}
                >
                  {submitting ? 'Booking...' : 'Book'}
                </Button>
                <Button
                  variant="ghost"
                  type="button"
                  disabled={submitting}
                  onClick={() => navigate('/doctors')}
                >
                  <UserRound size={18} />
                  Change Doctor
                </Button>
              </div>

              <div className="muted" style={{ fontWeight: 800, fontSize: 12, lineHeight: 1.5 }}>
                By booking, you agree to receive appointment notifications. Use the dashboard to cancel if needed.
              </div>
            </form>
          </div>
        </Card>

        <Card className="hoverLift">
          <div className="cardInner">
            <div style={{ fontWeight: 1000, fontSize: 16 }}>Appointment summary</div>

            <div style={{ marginTop: 12 }}>
              <div className="muted" style={{ fontWeight: 850, fontSize: 12 }}>Doctor</div>
              <div style={{ fontWeight: 1000, marginTop: 6 }}>
                {selectedDoctor ? selectedDoctor.name : '—'}
              </div>
              <div className="muted" style={{ fontWeight: 800, fontSize: 13, marginTop: 4 }}>
                {selectedDoctor ? selectedDoctor.specialization : ''}
              </div>
              <div style={{ marginTop: 10 }}>
                <Stars rating={selectedDoctor?.rating} />
              </div>
            </div>

            <div style={{ marginTop: 14 }}>
              <div className="muted" style={{ fontWeight: 850, fontSize: 12 }}>When</div>
              <div style={{ fontWeight: 1000, marginTop: 6 }}>
                {date || '—'} {time ? `• ${time}` : ''}
              </div>
            </div>

            <div style={{ marginTop: 14 }}>
              <div className="muted" style={{ fontWeight: 850, fontSize: 12 }}>Estimated consultation fee</div>
              <div style={{ fontWeight: 1100, fontSize: 26, marginTop: 6, color: '#083e98' }}>
                {typeof selectedDoctor?.fee === 'number' ? `₹${selectedDoctor.fee}` : '—'}
              </div>
            </div>

            <div className="featureItem" style={{ marginTop: 16, background: 'rgba(11, 94, 215, 0.06)' }}>
              <div style={{ fontWeight: 950 }}>Instant confirmation</div>
              <div className="muted" style={{ fontWeight: 750, fontSize: 12, marginTop: 6 }}>
                After booking, you can view or cancel from `Appointments`.
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

