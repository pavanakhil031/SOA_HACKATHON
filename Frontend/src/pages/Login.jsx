/**
 * Authentication Page - Clean Sign In & Registration with real backend API
 */
import { useState } from 'react'
import { Dumbbell, Eye, EyeOff, Lock, Mail, UserPlus, LogIn, ShieldCheck } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { authApi } from '../services/api'

export default function Login() {
  const { login, loading: authLoading, error: authError } = useAuth()
  const navigate = useNavigate()
  
  const [isRegister, setIsRegister] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [username, setUsername] = useState('')
  const [role, setRole] = useState('ADMIN')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)
  const [localError, setLocalError] = useState(null)

  async function handleAuth(e) {
    e.preventDefault()
    setLocalError(null)
    setMessage(null)
    setLoading(true)

    try {
      if (isRegister) {
        await authApi.register({
          username: username.trim() || email.trim(),
          email: email.trim(),
          password,
          role,
        })
        setMessage({ type: 'success', text: 'Account created successfully! Signing you in...' })
        const ok = await login(email.trim(), password)
        if (ok) {
          navigate('/dashboard')
        } else {
          setIsRegister(false)
        }
      } else {
        const ok = await login(email.trim(), password)
        if (ok) navigate('/dashboard')
      }
    } catch (err) {
      const errText = err.response?.data?.message || err.message || 'Authentication failed. Please verify your details.'
      setLocalError(errText)
    } finally {
      setLoading(false)
    }
  }

  const displayError = localError ?? authError

  return (
    <main className="login-page">
      <div className="login-backdrop-glow" />
      <section className="login-card">
        <div className="brand login-brand">
          <div className="brand-mark">
            <Dumbbell size={22} />
          </div>
          <div className="brand-name">PULSE<span>FIT</span></div>
        </div>

        <div className="login-tabs">
          <button
            type="button"
            className={`login-tab ${!isRegister ? 'active' : ''}`}
            onClick={() => { setIsRegister(false); setLocalError(null); setMessage(null) }}
          >
            <LogIn size={15} /> Sign In
          </button>
          <button
            type="button"
            className={`login-tab ${isRegister ? 'active' : ''}`}
            onClick={() => { setIsRegister(true); setLocalError(null); setMessage(null) }}
          >
            <UserPlus size={15} /> Register
          </button>
        </div>

        <div className="login-title">
          <h1>{isRegister ? 'Create an Account' : 'Welcome Back'}</h1>
          <p>{isRegister ? 'Set up your credentials to manage PulseFit' : 'Sign in to access your gym operations dashboard'}</p>
        </div>

        {displayError && (
          <div className="error-banner" role="alert">{displayError}</div>
        )}

        {message && (
          <div className="success-banner" role="alert">{message.text}</div>
        )}

        <form onSubmit={handleAuth}>
          {isRegister && (
            <div className="form-field">
              <label htmlFor="regUsername">Full Name / Operator Name</label>
              <div className="input-with-icon">
                <input
                  id="regUsername"
                  type="text"
                  placeholder="e.g. Operator Name"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
            </div>
          )}

          <div className="form-field">
            <label htmlFor="authEmail">Email or Username</label>
            <div className="input-with-icon">
              <input
                id="authEmail"
                type="text"
                placeholder="you@pulsefit.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="authPassword">Password</label>
            <div className="input-with-icon password-input-wrap">
              <input
                id="authPassword"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {isRegister && (
            <div className="form-field">
              <label htmlFor="roleSelect">Administrative Role</label>
              <select
                id="roleSelect"
                className="select"
                style={{ width: '100%', height: 42 }}
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="ADMIN">Administrator (Full Access)</option>
                <option value="MANAGER">Gym Manager</option>
                <option value="TRAINER">Staff / Trainer</option>
              </select>
            </div>
          )}

          <button className="primary-button submit-btn" type="submit" disabled={loading || authLoading}>
            {loading || authLoading
              ? 'Authenticating...'
              : (isRegister ? 'Complete Registration' : 'Sign In')}
          </button>
        </form>

        <div className="auth-footer-prompt">
          {!isRegister ? (
            <p>
              New operator?{' '}
              <button
                type="button"
                className="link-btn"
                onClick={() => { setIsRegister(true); setLocalError(null); setMessage(null) }}
              >
                Create an account
              </button>
            </p>
          ) : (
            <p>
              Already registered?{' '}
              <button
                type="button"
                className="link-btn"
                onClick={() => { setIsRegister(false); setLocalError(null); setMessage(null) }}
              >
                Sign in instead
              </button>
            </p>
          )}
        </div>
      </section>
    </main>
  )
}
