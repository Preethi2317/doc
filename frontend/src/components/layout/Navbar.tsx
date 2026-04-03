import { NavLink, useNavigate } from 'react-router-dom'
import { LogOut, Stethoscope, CalendarDays, UserRound, ShieldCheck } from 'lucide-react'

import { useAuth } from '../../auth/useAuth'

function firstName(name: string) {
  const trimmed = name.trim()
  if (!trimmed) return ''
  return trimmed.split(/\s+/)[0]
}

export default function Navbar() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const name = user?.name ? firstName(user.name) : ''

  return (
    <div className="navWrap">
      <div className="navBrand" role="banner" aria-label="Healthcare Appointment Booking">
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 14,
            background: 'rgba(11, 94, 215, 0.12)',
            border: '1px solid rgba(11, 94, 215, 0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#083e98',
            flex: '0 0 auto',
          }}
        >
          <Stethoscope size={20} />
        </div>
        <div style={{ display: 'grid', gap: 2, lineHeight: 1.1 }}>
          <span style={{ fontWeight: 900, letterSpacing: '-0.2px' }}>DoctorBook</span>
          {name ? (
            <span className="muted" style={{ fontWeight: 700, fontSize: 12 }}>
              Welcome {name}
            </span>
          ) : (
            <span className="muted" style={{ fontWeight: 700, fontSize: 12 }}>
              Book appointments faster
            </span>
          )}
        </div>
      </div>

      <nav className="navLinks" aria-label="Primary navigation">
        <NavLink
          to="/"
          className={({ isActive }) => `navLink ${isActive ? 'navLinkActive' : ''}`}
          end
        >
          <span className="row" style={{ gap: 8 }}>
            <ShieldCheck size={16} />
            Home
          </span>
        </NavLink>

        <NavLink
          to="/doctors"
          className={({ isActive }) => `navLink ${isActive ? 'navLinkActive' : ''}`}
        >
          <span className="row" style={{ gap: 8 }}>
            <UserRound size={16} />
            Doctors
          </span>
        </NavLink>

        <NavLink
          to="/appointments"
          className={({ isActive }) => `navLink ${isActive ? 'navLinkActive' : ''}`}
        >
          <span className="row" style={{ gap: 8 }}>
            <CalendarDays size={16} />
            Dashboard
          </span>
        </NavLink>

        <button
          type="button"
          className="btn btnGhost"
          onClick={() => {
            logout()
            navigate('/login', { replace: true })
          }}
          style={{ padding: '9px 12px' }}
        >
          <LogOut size={16} />
          Logout
        </button>
      </nav>
    </div>
  )
}

