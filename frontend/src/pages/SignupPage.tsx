import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, UserRound } from 'lucide-react'
import { toast } from 'react-toastify'

import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Spinner from '../components/ui/Spinner'
import { useAuth } from '../auth/useAuth'

function isEmailValid(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

export default function SignupPage() {
  const navigate = useNavigate()
  const { isAuthenticated, isLoading, signup } = useAuth()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!isLoading && isAuthenticated) navigate('/', { replace: true })
  }, [isLoading, isAuthenticated, navigate])

  const validation = useMemo(() => {
    const nameOk = name.trim().length >= 2
    const emailOk = email.trim().length > 0 && isEmailValid(email)
    const pwOk = password.length >= 6
    const confirmOk = confirmPassword.length > 0 && confirmPassword === password

    const formOk = nameOk && emailOk && pwOk && confirmOk

    return {
      formOk,
      nameOk,
      emailOk,
      pwOk,
      confirmOk,
      nameError: nameOk ? '' : name.trim().length === 0 ? 'Name is required' : 'Name must be at least 2 characters',
      emailError: email.trim().length === 0 ? 'Email is required' : isEmailValid(email) ? '' : 'Enter a valid email',
      passwordError: password.length === 0 ? 'Password is required' : password.length < 6 ? 'Password must be at least 6 characters' : '',
      confirmError:
        confirmPassword.length === 0
          ? 'Confirm your password'
          : confirmPassword !== password
            ? 'Passwords do not match'
            : '',
    }
  }, [name, email, password, confirmPassword])

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!validation.formOk) {
      if (!validation.nameOk) toast.error(validation.nameError)
      else if (!validation.emailOk) toast.error(validation.emailError)
      else if (!validation.pwOk) toast.error(validation.passwordError)
      else if (!validation.confirmOk) toast.error(validation.confirmError)
      return
    }

    setSubmitting(true)
    try {
      await signup({ name, email, password })
      navigate('/login', { replace: true })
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
      <div className="card" style={{ width: '100%', maxWidth: 520 }}>
        <div className="cardInner" style={{ padding: 22 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontWeight: 1000, fontSize: 22, letterSpacing: '-0.4px' }}>Sign up</div>
              <div className="muted" style={{ fontWeight: 750, marginTop: 6, fontSize: 13 }}>
                Signup is quick and secure
              </div>
            </div>
            <div style={{ width: 44, height: 44, borderRadius: 16, background: 'rgba(11, 94, 215, 0.12)', border: '1px solid rgba(11, 94, 215, 0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#083e98' }}>
              <UserRound size={20} />
            </div>
          </div>

          <form onSubmit={onSubmit} className="grid" style={{ gap: 14, marginTop: 18 }}>
            <Input
              label="Full name"
              type="text"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              error={name.trim().length ? (validation.nameOk ? undefined : validation.nameError) : undefined}
              autoComplete="name"
            />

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
              <label className="label">Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  className="input"
                  type="password"
                  name="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  autoComplete="new-password"
                  style={{ paddingRight: 44 }}
                />
                <div style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', color: 'rgba(11, 94, 215, 0.85)' }}>
                  <Lock size={18} />
                </div>
              </div>
              {!validation.pwOk && password.length > 0 ? <div className="helpError">{validation.passwordError}</div> : null}
            </div>

            <div className="field">
              <label className="label">Confirm password</label>
              <div style={{ position: 'relative' }}>
                <input
                  className="input"
                  type="password"
                  name="confirmPassword"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  autoComplete="new-password"
                  style={{ paddingRight: 44 }}
                />
                <div style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', color: 'rgba(11, 94, 215, 0.85)' }}>
                  <Mail size={18} style={{ opacity: 0.75 }} />
                </div>
              </div>
              {!validation.confirmOk && confirmPassword.length > 0 ? <div className="helpError">{validation.confirmError}</div> : null}
            </div>

            <Button variant="primary" type="submit" disabled={!validation.formOk || submitting}>
              {submitting ? 'Creating...' : 'Sign up'}
            </Button>

            <div className="muted" style={{ fontWeight: 750, fontSize: 13, textAlign: 'center', marginTop: 4 }}>
              Already have an account?{' '}
              <Link to="/login" style={{ color: '#0b5ed7', fontWeight: 900 }}>
                Login
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

