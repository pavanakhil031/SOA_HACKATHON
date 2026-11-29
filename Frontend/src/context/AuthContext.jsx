/**
 * AuthContext – provides { user, token, login, logout, loading }
 * Persists JWT + user object in localStorage so the session survives page reloads.
 */
import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { authApi } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('pulsefit_user')
      return stored ? JSON.parse(stored) : null
    } catch {
      return null
    }
  })
  const [token, setToken] = useState(() => localStorage.getItem('pulsefit_token'))
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // On mount verify the stored token is still valid against auth-service
  useEffect(() => {
    if (!token) return
    authApi.me()
      .then((profile) => {
        setUser(profile)
        localStorage.setItem('pulsefit_user', JSON.stringify(profile))
      })
      .catch((err) => {
        if (err.response?.status === 401) {
          localStorage.removeItem('pulsefit_token')
          localStorage.removeItem('pulsefit_user')
          setToken(null)
          setUser(null)
        }
      })
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const login = useCallback(async (email, password) => {
    setLoading(true)
    setError(null)
    try {
      const { token: jwt, user: profile } = await authApi.login(email, password)
      localStorage.setItem('pulsefit_token', jwt)
      localStorage.setItem('pulsefit_user', JSON.stringify(profile))
      setToken(jwt)
      setUser(profile)
      return true
    } catch (err) {
      setError(err.response?.data?.message ?? 'Login failed. Check your credentials.')
      return false
    } finally {
      setLoading(false)
    }
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('pulsefit_token')
    localStorage.removeItem('pulsefit_user')
    setToken(null)
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, token, loading, error, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
