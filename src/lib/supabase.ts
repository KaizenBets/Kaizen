import { createClient, SupabaseClient } from '@supabase/supabase-js'

let _supabase: SupabaseClient | null = null

function getSupabase(): SupabaseClient {
  if (_supabase) return _supabase

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error('Missing Supabase environment variables. Please check your .env.local file.')
  }

  _supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true
    }
  })

  return _supabase
}

// Auth helper functions
export const auth = {
  // Sign in with phone number
  signInWithPhone: async (phone: string) => {
    const { data, error } = await getSupabase().auth.signInWithOtp({
      phone: phone,
    })
    return { data, error }
  },

  // Verify OTP
  verifyOtp: async (phone: string, token: string) => {
    const { data, error } = await getSupabase().auth.verifyOtp({
      phone: phone,
      token: token,
      type: 'sms'
    })
    return { data, error }
  },

  // Sign out
  signOut: async () => {
    const { error } = await getSupabase().auth.signOut()
    return { error }
  },

  // Get current session
  getSession: async () => {
    const { data: { session }, error } = await getSupabase().auth.getSession()
    return { session, error }
  },

  // Get current user
  getUser: async () => {
    const { data: { user }, error } = await getSupabase().auth.getUser()
    return { user, error }
  }
}

// Types for better TypeScript support
export type AuthError = {
  message: string
  status?: number
}

export type AuthUser = {
  id: string
  phone?: string
  email?: string
  created_at: string
  last_sign_in_at?: string
}
