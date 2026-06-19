import { useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from './supabaseClient'

function Auth({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (!email || !password) {
      setError('Please enter both email and password.')
      return
    }

    setLoading(true)

    const isDemoLogin =
      email.trim().toLowerCase() === 'demo@example.com' &&
      password === 'password123'

    if (!supabase || isDemoLogin) {
      onLogin({ email })
      setLoading(false)
      return
    }

    const { data, error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    setLoading(false)

    if (signInError) {
      if (email.trim().toLowerCase() === 'demo@example.com') {
        onLogin({ email })
        return
      }

      setError(signInError.message)
      return
    }

    onLogin(data.user ?? { email })
  }

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <p className="nav-tag">Secure Access</p>
        <h2>eRescue Network</h2>
        <form onSubmit={handleSubmit} className="auth-form">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error && <p className="auth-error">{error}</p>}
          <button type="submit" className="primary-btn" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <p className="auth-footer-links">
          Don’t have an account? <Link to="/register">Create one</Link>
        </p>
        <p className="auth-footer-links">
          <Link to="/">Back to home</Link>
        </p>
      </div>
    </div>
  )
}

export default Auth
