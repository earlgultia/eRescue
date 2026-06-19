const fallbackSupabase = {
  auth: {
    onAuthStateChange: () => ({
      data: {
        subscription: {
          unsubscribe: () => {},
        },
      },
    }),
    getSession: async () => ({ data: { session: null } }),
    signOut: async () => ({ error: null }),
    signInWithPassword: async ({ email, password }) => {
      if (!email || !password) {
        return {
          data: null,
          error: { message: 'Email and password are required.' },
        }
      }

      return {
        data: { user: { email } },
        error: null,
      }
    },
  },
}

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

let supabaseClient = null

if (supabaseUrl && supabaseAnonKey) {
  try {
    const { createClient } = await import('@supabase/supabase-js')
    supabaseClient = createClient(supabaseUrl, supabaseAnonKey)
  } catch (error) {
    console.warn('Supabase client unavailable, continuing in demo mode.', error)
  }
}

export const supabase = supabaseClient || fallbackSupabase
