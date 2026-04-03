import { useEffect, useMemo, useState } from 'react'
import { Search } from 'lucide-react'

import { listDoctors } from '../api/doctorsApi'
import type { Doctor } from '../types/domain'
import DoctorCard from '../components/doctor/DoctorCard'
import Card from '../components/ui/Card'

export default function DoctorsPage() {
  const [specialization, setSpecialization] = useState('')
  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const query = specialization.trim()
  const debouncedQuery = useDebouncedValue(query, 350)

  useEffect(() => {
    let cancelled = false
    async function load() {
      setLoading(true)
      setError(null)
      try {
        const data = await listDoctors({ specialization: debouncedQuery || undefined })
        if (!cancelled) setDoctors(data)
      } catch (err) {
        const message = err instanceof Error ? err.message : undefined
        if (!cancelled) setError(message ?? 'Failed to load doctors')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [debouncedQuery])

  const placeholderCards = useMemo(() => Array.from({ length: 6 }), [])

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <div style={{ display: 'grid', gap: 4 }}>
          <div style={{ fontWeight: 1000, fontSize: 20, letterSpacing: '-0.3px' }}>Find Doctors</div>
          <div className="muted" style={{ fontWeight: 750, fontSize: 13 }}>
            Search by specialization and book from available slots
          </div>
        </div>
      </div>

      <Card>
        <div className="cardInner">
          <div className="row" style={{ justifyContent: 'space-between', gap: 14, flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 320px' }}>
              <label className="label">Specialization</label>
              <div style={{ position: 'relative', marginTop: 8 }}>
                <input
                  className="input"
                  value={specialization}
                  onChange={(e) => setSpecialization(e.target.value)}
                  placeholder="e.g., Cardiology, Dermatology, Pediatrics"
                />
                <div style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', color: 'rgba(11, 94, 215, 0.9)' }}>
                  <Search size={18} />
                </div>
              </div>
            </div>

            <div style={{ minWidth: 160, textAlign: 'right' }}>
              <div className="muted" style={{ fontWeight: 850, fontSize: 12 }}>Results</div>
              <div style={{ fontWeight: 1000, fontSize: 18 }}>{loading ? '—' : doctors.length}</div>
            </div>
          </div>
        </div>
      </Card>

      {loading ? (
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
          {placeholderCards.map((_, i) => (
            <div key={i} className="card skeleton">
              <div className="cardInner" style={{ minHeight: 150 }} />
            </div>
          ))}
        </div>
      ) : error ? (
        <Card>
          <div className="cardInner">
            <div style={{ fontWeight: 1000 }}>Couldn&apos;t load doctors</div>
            <div className="muted" style={{ marginTop: 6, fontWeight: 750 }}>{error}</div>
          </div>
        </Card>
      ) : doctors.length === 0 ? (
        <Card>
          <div className="cardInner">
            <div style={{ fontWeight: 1000 }}>No doctors found</div>
            <div className="muted" style={{ marginTop: 6, fontWeight: 750 }}>
              Try a different specialization search.
            </div>
          </div>
        </Card>
      ) : (
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
          {doctors.map((d) => (
            <DoctorCard key={d.id} doctor={d} />
          ))}
        </div>
      )}
    </div>
  )
}

function useDebouncedValue<T>(value: T, delayMs: number) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delayMs)
    return () => clearTimeout(t)
  }, [value, delayMs])

  return debounced
}

