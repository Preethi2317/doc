import { useNavigate } from 'react-router-dom'
import { CalendarDays, Search, ShieldCheck, Stethoscope } from 'lucide-react'

import Button from '../components/ui/Button'

export default function HomePage() {
  const navigate = useNavigate()

  return (
    <div className="grid" style={{ gap: 18 }}>
      <section className="heroGrid" aria-label="Healthcare Appointment Booking">
        <div className="card">
          <div className="cardInner">
            <div
              className="muted"
              style={{
                fontWeight: 900,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                fontSize: 12,
              }}
            >
              Doctor Appointment Booking
            </div>

            <div className="heroTitle" style={{ marginTop: 10 }}>
              Book doctor visits in minutes.
            </div>
            <p className="heroSubtitle">
              Search by specialization, pick an available time slot, and manage appointments from one dashboard.
            </p>

            <div className="row" style={{ marginTop: 16, flexWrap: 'wrap' }}>
              <Button variant="primary" onClick={() => navigate('/doctors')}>
                <Search size={18} />
                Find Doctors
              </Button>
              <Button variant="ghost" onClick={() => navigate('/appointments')}>
                <CalendarDays size={18} />
                View Dashboard
              </Button>
            </div>

            <div
              className="grid"
              style={{
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: 12,
                marginTop: 18,
              }}
            >
              <div className="featureItem">
                <div className="row" style={{ gap: 10 }}>
                  <Stethoscope size={18} color="#0b5ed7" />
                  <div style={{ display: 'grid', gap: 3 }}>
                    <div style={{ fontWeight: 950 }}>Doctor Profiles</div>
                    <div className="muted" style={{ fontWeight: 750, fontSize: 12 }}>
                      Fees, ratings, experience
                    </div>
                  </div>
                </div>
              </div>

              <div className="featureItem">
                <div className="row" style={{ gap: 10 }}>
                  <CalendarDays size={18} color="#0b5ed7" />
                  <div style={{ display: 'grid', gap: 3 }}>
                    <div style={{ fontWeight: 950 }}>Quick Booking</div>
                    <div className="muted" style={{ fontWeight: 750, fontSize: 12 }}>
                      Date + time validation
                    </div>
                  </div>
                </div>
              </div>

              <div className="featureItem">
                <div className="row" style={{ gap: 10 }}>
                  <ShieldCheck size={18} color="#0b5ed7" />
                  <div style={{ display: 'grid', gap: 3 }}>
                    <div style={{ fontWeight: 950 }}>One-Place Management</div>
                    <div className="muted" style={{ fontWeight: 750, fontSize: 12 }}>
                      View and cancel appointments
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card hoverLift" style={{ alignSelf: 'stretch' }}>
          <div className="cardInner">
            <div style={{ fontWeight: 950, fontSize: 18, letterSpacing: '-0.2px' }}>
              Built for real-world care journeys
            </div>
            <div className="grid" style={{ marginTop: 14, gap: 12 }}>
              <div className="featureItem" style={{ margin: 0 }}>
                <div style={{ fontWeight: 900 }}>Cleaner scheduling</div>
                <div className="muted" style={{ fontWeight: 750, fontSize: 12, marginTop: 4 }}>
                  Book, view, and cancel appointments in one place.
                </div>
              </div>
              <div className="featureItem" style={{ margin: 0 }}>
                <div style={{ fontWeight: 900 }}>Fast search</div>
                <div className="muted" style={{ fontWeight: 750, fontSize: 12, marginTop: 4 }}>
                  Filter doctors by specialization and compare fees.
                </div>
              </div>
              <div className="featureItem" style={{ margin: 0 }}>
                <div style={{ fontWeight: 900 }}>Responsive experience</div>
                <div className="muted" style={{ fontWeight: 750, fontSize: 12, marginTop: 4 }}>
                  Cards, shadows, spinners, and toast notifications.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Dashboard preview">
        <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <div style={{ fontWeight: 950, fontSize: 18, letterSpacing: '-0.2px' }}>
            Your appointment dashboard
          </div>
          <div className="muted" style={{ fontWeight: 800, fontSize: 13 }}>
            Upcoming and past visits
          </div>
        </div>

        <div className="grid featureGrid" style={{ marginTop: 12 }}>
          <div className="featureItem">
            <div className="row" style={{ gap: 10 }}>
              <CalendarDays size={18} color="#0b5ed7" />
              <div style={{ fontWeight: 950 }}>Upcoming</div>
            </div>
            <div className="muted" style={{ fontWeight: 750, fontSize: 12, marginTop: 6 }}>
              See next appointments at a glance.
            </div>
          </div>
          <div className="featureItem">
            <div className="row" style={{ gap: 10 }}>
              <CalendarDays size={18} color="#0b5ed7" />
              <div style={{ fontWeight: 950 }}>Past</div>
            </div>
            <div className="muted" style={{ fontWeight: 750, fontSize: 12, marginTop: 6 }}>
              Review completed visits anytime.
            </div>
          </div>
          <div className="featureItem">
            <div className="row" style={{ gap: 10 }}>
              <Stethoscope size={18} color="#0b5ed7" />
              <div style={{ fontWeight: 950 }}>Cancel when needed</div>
            </div>
            <div className="muted" style={{ fontWeight: 750, fontSize: 12, marginTop: 6 }}>
              Remove appointments securely with one click.
            </div>
          </div>
          <div className="featureItem">
            <div className="row" style={{ gap: 10 }}>
              <Search size={18} color="#0b5ed7" />
              <div style={{ fontWeight: 950 }}>One flow</div>
            </div>
            <div className="muted" style={{ fontWeight: 750, fontSize: 12, marginTop: 6 }}>
              Doctors → Booking → Dashboard.
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

