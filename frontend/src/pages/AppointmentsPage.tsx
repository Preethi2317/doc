import { useEffect, useMemo, useState } from 'react'
import { CalendarDays, Trash2 } from 'lucide-react'
import { toast } from 'react-toastify'

import { cancelAppointment, listAppointments } from '../api/appointmentsApi'
import type { Appointment } from '../types/domain'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Spinner from '../components/ui/Spinner'
import { useAuth } from '../auth/useAuth'

function formatDateTime(date: Date) {
  // Keep it simple and deterministic for production UI
  const datePart = date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: '2-digit' })
  const timePart = date.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
  return `${datePart} • ${timePart}`
}

function toDate(appt: Appointment): Date | null {
  if (appt.dateTime) {
    const d = new Date(appt.dateTime)
    return Number.isNaN(d.getTime()) ? null : d
  }
  if (appt.date && appt.time) {
    const d = new Date(`${appt.date}T${appt.time}:00`)
    return Number.isNaN(d.getTime()) ? null : d
  }
  return null
}

export default function AppointmentsPage() {
  const { user } = useAuth()

  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    async function load() {
      setLoading(true)
      setError(null)
      try {
        const data = await listAppointments()
        if (!cancelled) setAppointments(data)
      } catch (err) {
        const message = err instanceof Error ? err.message : undefined
        if (!cancelled) setError(message ?? 'Failed to load appointments')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()

    return () => {
      cancelled = true
    }
  }, [])

  const grouped = useMemo(() => {
    const now = new Date()
    const upcoming: (Appointment & { dt: Date })[] = []
    const past: (Appointment & { dt: Date })[] = []

    for (const a of appointments) {
      const dt = toDate(a)
      if (!dt) continue
      const bucket = dt.getTime() >= now.getTime() ? upcoming : past
      bucket.push({ ...a, dt })
    }

    upcoming.sort((x, y) => x.dt.getTime() - y.dt.getTime())
    past.sort((x, y) => y.dt.getTime() - x.dt.getTime())

    return { upcoming, past }
  }, [appointments])

  const onCancel = async (appointmentId: string) => {
    try {
      await cancelAppointment(appointmentId)
      toast.success('Appointment cancelled')
      setAppointments((prev) => prev.filter((a) => a.id !== appointmentId))
    } catch (err) {
      const message = err instanceof Error ? err.message : undefined
      toast.error(message ?? 'Unable to cancel appointment')
    }
  }

  if (loading) {
    return (
      <div style={{ display: 'grid', placeItems: 'center', padding: '30px 0' }}>
        <Spinner label="Loading appointments..." />
      </div>
    )
  }

  return (
    <div className="grid" style={{ gap: 16 }}>
      <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <div className="row" style={{ gap: 10 }}>
          <CalendarDays size={20} color="#0b5ed7" />
          <div>
            <div style={{ fontWeight: 1000, fontSize: 20, letterSpacing: '-0.3px' }}>
              {user?.name ? `Welcome ${user.name}` : 'Welcome'}
            </div>
            <div className="muted" style={{ fontWeight: 750, fontSize: 13 }}>
              Upcoming and past appointments
            </div>
          </div>
        </div>
      </div>

      {error ? (
        <Card>
          <div className="cardInner">
            <div style={{ fontWeight: 1000 }}>Couldn&apos;t load appointments</div>
            <div className="muted" style={{ marginTop: 6, fontWeight: 750 }}>{error}</div>
          </div>
        </Card>
      ) : null}

      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <Card>
          <div className="cardInner">
            <div style={{ fontWeight: 1000, fontSize: 16 }}>Upcoming</div>
            <div className="muted" style={{ marginTop: 6, fontWeight: 750, fontSize: 13 }}>
              Your next visits
            </div>

            <div className="grid" style={{ marginTop: 14, gap: 12 }}>
              {grouped.upcoming.length === 0 ? (
                <div className="muted" style={{ fontWeight: 800 }}>
                  No upcoming appointments.
                </div>
              ) : (
                grouped.upcoming.map((a) => (
                  <div
                    key={a.id}
                    className="featureItem"
                    style={{ margin: 0, padding: 14, background: 'rgba(11, 94, 215, 0.04)' }}
                  >
                    <div className="row" style={{ justifyContent: 'space-between', gap: 12, alignItems: 'flex-start' }}>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 1000 }}>
                          {a.doctorName ?? 'Doctor'}{' '}
                          {a.specialization ? (
                            <span className="muted" style={{ fontWeight: 850, fontSize: 13 }}>
                              • {a.specialization}
                            </span>
                          ) : null}
                        </div>
                        <div className="muted" style={{ fontWeight: 800, marginTop: 6, fontSize: 13 }}>
                          {formatDateTime(a.dt)}
                        </div>
                        {typeof a.fee === 'number' ? (
                          <div className="muted" style={{ fontWeight: 850, marginTop: 4, fontSize: 13 }}>
                            Fee: ₹{a.fee}
                          </div>
                        ) : null}
                      </div>

                      <Button
                        variant="danger"
                        type="button"
                        onClick={() => onCancel(a.id)}
                        style={{ padding: '10px 12px' }}
                      >
                        <Trash2 size={18} />
                        Cancel
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </Card>

        <Card>
          <div className="cardInner">
            <div style={{ fontWeight: 1000, fontSize: 16 }}>Past</div>
            <div className="muted" style={{ marginTop: 6, fontWeight: 750, fontSize: 13 }}>
              Completed visits
            </div>

            <div className="grid" style={{ marginTop: 14, gap: 12 }}>
              {grouped.past.length === 0 ? (
                <div className="muted" style={{ fontWeight: 800 }}>
                  No past appointments.
                </div>
              ) : (
                grouped.past.map((a) => (
                  <div key={a.id} className="featureItem" style={{ margin: 0, padding: 14 }}>
                    <div style={{ fontWeight: 1000 }}>
                      {a.doctorName ?? 'Doctor'}
                      {a.specialization ? (
                        <span className="muted" style={{ fontWeight: 850, fontSize: 13 }}>
                          {' '}
                          • {a.specialization}
                        </span>
                      ) : null}
                    </div>
                    <div className="muted" style={{ fontWeight: 800, marginTop: 6, fontSize: 13 }}>
                      {formatDateTime(a.dt)}
                    </div>
                    {typeof a.fee === 'number' ? (
                      <div className="muted" style={{ fontWeight: 850, marginTop: 4, fontSize: 13 }}>
                        Fee: ₹{a.fee}
                      </div>
                    ) : null}
                  </div>
                ))
              )}
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

