import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Mail, Lock } from 'lucide-react'
import { toast } from 'react-toastify'

import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Spinner from '../components/ui/Spinner'
import { useAuth } from '../auth/useAuth'

function isEmailValid(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

export default function LoginPage() {
  const navigate = useNavigate()
  const { isAuthenticated, isLoading, login } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!isLoading && isAuthenticated) navigate('/', { replace: true })
  }, [isLoading, isAuthenticated, navigate])

  const validation = useMemo(() => {
    const emailOk = email.trim().length > 0 && isEmailValid(email)
    const pwOk = password.length >= 6
    return {
      emailOk,
      pwOk,
      formOk: emailOk && pwOk,
      emailError: email.trim().length === 0 ? 'Email is required' : isEmailValid(email) ? '' : 'Enter a valid email',
      passwordError: password.length === 0 ? 'Password is required' : password.length < 6 ? 'Password must be at least 6 characters' : '',
    }
  }, [email, password])

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!validation.formOk) {
      if (!validation.emailOk) toast.error(validation.emailError)
      else if (!validation.pwOk) toast.error(validation.passwordError)
      return
    }

    setSubmitting(true)
    try {
      await login({ email, password })
      navigate('/', { replace: true })
    } finally {
      setSubmitting(false)
    }
  }

  if (isLoading) {
    return (
      <div className="appContainer page">
        <Spinner label="Loading..." />
      </div>
    )
  }

  return (
    <div className="appContainer page" style={{ display: 'grid', placeItems: 'center', paddingTop: 26 }}>
      <div className="card" style={{ width: '100%', maxWidth: 460 }}>
        <div className="cardInner" style={{ padding: 22 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontWeight: 1000, fontSize: 22, letterSpacing: '-0.4px' }}>Login</div>
              <div className="muted" style={{ fontWeight: 750, marginTop: 6, fontSize: 13 }}>
                Secure access for patients
              </div>
            </div>
            <div style={{ width: 44, height: 44, borderRadius: 16, background: 'rgba(11, 94, 215, 0.12)', border: '1px solid rgba(11, 94, 215, 0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#083e98' }}>
              <Mail size={20} />
            </div>
          </div>

          <form onSubmit={onSubmit} className="grid" style={{ gap: 14, marginTop: 18 }}>
            <Input
              label="Email"
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              error={email.trim().length ? (validation.emailOk ? undefined : validation.emailError) : undefined}
              autoComplete="email"
            />

            <div className="field">
              <div className="row" style={{ justifyContent: 'space-between' }}>
                <label className="label">Password</label>
              </div>
              <div style={{ position: 'relative' }}>
                <input
                  className="input"
                  type="password"
                  name="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Your password"
                  autoComplete="current-password"
                />
                <div style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', color: 'rgba(11, 94, 215, 0.85)' }}>
                  <Lock size={18} />
                </div>
              </div>
              {!validation.pwOk && password.length > 0 ? <div className="helpError">{validation.passwordError}</div> : null}
            </div>

            <Button variant="primary" type="submit" disabled={!validation.formOk || submitting}>
              {submitting ? 'Logging in...' : 'Login'}
            </Button>

            <div className="muted" style={{ fontWeight: 750, fontSize: 13, textAlign: 'center', marginTop: 4 }}>
              Don&apos;t have an account?{' '}
              <Link to="/signup" style={{ color: '#0b5ed7', fontWeight: 900 }}>
                Sign up
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

