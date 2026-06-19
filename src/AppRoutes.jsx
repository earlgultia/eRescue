import { useEffect, useState } from 'react'
import App from './App'
import Auth from './Auth'
import { supabase } from './supabaseClient'

function AppRoutes() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    if (!supabase) {
      setLoading(false)
      return () => {
        isMounted = false
      }
    }

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (isMounted) {
        setUser(session?.user ?? null)
      }
    })

    supabase.auth.getSession().then(({ data }) => {
      if (isMounted) {
        setUser(data.session?.user ?? null)
        setLoading(false)
      }
    })

    return () => {
      isMounted = false
      authListener.subscription.unsubscribe()
    }
  }, [])

  if (loading) {
    return (
      <div className="auth-screen">
        <div className="auth-card">
          <p className="nav-tag">Loading</p>
          <h2>Please wait...</h2>
        </div>
      </div>
    )
  }

  if (!user) {
    return <Auth onLogin={setUser} />
  }

  return (
    <App
      user={user}
      onLogout={async () => {
        if (supabase) {
          await supabase.auth.signOut()
        }
        setUser(null)
      }}
    />
  )
}

export default AppRoutes
