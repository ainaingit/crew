import { type User } from '@supabase/supabase-js'
import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react'

import { supabase } from '../utils/supabase'
import { queryClient } from '../lib/QueryClient'

// Define the authentication context's data and methods
interface AuthContextProps {
  user: User | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
}

// Create the authentication context
const AuthContext = createContext<AuthContextProps | undefined>(undefined)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  // Store the currently authenticated user
  const [user, setUser] = useState<User | null>(null)

  // Track the initial session restoration
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Restore the initial session and listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        // Clear cached data when the user signs out
        if (event === 'SIGNED_OUT') {
          queryClient.clear()
        }

        // Update the current user
        setUser(session?.user ?? null)

        // Mark the initial session check as complete
        setLoading(false)
      }
    )

    // Remove the listener when the provider unmounts
    return () => subscription.unsubscribe()
  }, [])

  // Sign in using an email and password
  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    // Let the calling component handle authentication errors
    if (error) throw error
  }

  // Sign out the current user
  const signOut = async () => {
    const { error } = await supabase.auth.signOut()

    if (error) throw error

    // The auth listener will reset the user and clear the cache
  }

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

// Access authentication state from any component inside AuthProvider
export const useAuth = () => {
  const ctx = useContext(AuthContext)

  // Ensure the hook is used inside the AuthProvider
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider')
  }

  return ctx
}