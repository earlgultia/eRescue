import { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import App from './App'
import About from './About'
import Auth from './Auth'
import Help from './Help'
import Landing from './Landing'
import Profile from './Profile'
import Register from './Register'
import { supabase } from './supabaseClient'

function AppRoutes() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    let isMounted = true

    const cleanup = () => {
      isMounted = false
    }

    if (!supabase) {
      return cleanup
    }

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (isMounted) {
        setUser(session?.user ?? null)
      }
    })

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (isMounted) {
          setUser(data.session?.user ?? null)
        }
      })
      .catch((error) => {
        console.warn('Unable to load session, continuing in demo mode.', error)
      })

    return () => {
      cleanup()
      authListener?.subscription?.unsubscribe?.()
    }
  }, [])

  if (!user) {
    return (
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/about" element={<About />} />
        <Route path="/help" element={<Help />} />
        <Route path="/login" element={<Auth onLogin={setUser} />} />
        <Route path="/register" element={<Register onLogin={setUser} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    )
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <App
            user={user}
            onLogout={async () => {
              if (supabase) {
                await supabase.auth.signOut()
              }
              setUser(null)
            }}
          />
        }
      />
      <Route
        path="/profile"
        element={
          <Profile
            user={user}
            onLogout={async () => {
              if (supabase) {
                await supabase.auth.signOut()
              }
              setUser(null)
            }}
          />
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRoutes
