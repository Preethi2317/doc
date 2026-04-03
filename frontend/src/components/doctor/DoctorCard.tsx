import { useNavigate } from 'react-router-dom'
import type { Doctor } from '../../types/domain'
import Card from '../ui/Card'
import Stars from '../ui/Stars'

export default function DoctorCard({ doctor }: { doctor: Doctor }) {
  const navigate = useNavigate()

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => navigate(`/doctors/${doctor.id}`)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          navigate(`/doctors/${doctor.id}`)
        }
      }}
      className="hoverLift"
      style={{ cursor: 'pointer' }}
      aria-label={`Doctor profile for ${doctor.name}`}
    >
      <Card>
        <div className="grid" style={{ gap: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontWeight: 950, fontSize: 16, letterSpacing: '-0.2px' }}>
                {doctor.name}
              </div>
              <div className="muted" style={{ fontWeight: 750, fontSize: 13, marginTop: 2 }}>
                {doctor.specialization}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="muted" style={{ fontWeight: 800, fontSize: 12 }}>
                Experience
              </div>
              <div style={{ fontWeight: 950 }}>{doctor.experienceYears ?? '—'} yrs</div>
            </div>
          </div>

          <div className="row" style={{ justifyContent: 'space-between' }}>
            <Stars rating={doctor.rating} />
            <div style={{ textAlign: 'right' }}>
              <div className="muted" style={{ fontWeight: 800, fontSize: 12 }}>
                Consultation fee
              </div>
              <div style={{ fontWeight: 950 }}>
                {typeof doctor.fee === 'number' ? `₹${doctor.fee}` : '—'}
              </div>
            </div>
          </div>

          {doctor.hospital ? (
            <div className="muted" style={{ fontWeight: 700, fontSize: 13 }}>
              {doctor.hospital}
            </div>
          ) : null}
        </div>
      </Card>
    </div>
  )
}

