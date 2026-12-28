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
        const currentUser = session?.user ?? null

        // Clear queries and mutations when the user signs out
        if (event === 'SIGNED_OUT') {
          queryClient.clear()

          // Verify cache cleanup in development
          if (__DEV__) {
            console.log('[Auth] Query cache:', queryClient.getQueryCache().getAll().length)
            console.log('[Auth] Mutation cache:', queryClient.getMutationCache().getAll().length)
          }
        }

        // Update the authenticated user
        setUser(currentUser)

        // Finish the initial session check
        setLoading(false)

        // Log auth changes without exposing credentials or tokens
        if (__DEV__) {
          console.log('[Auth] Event:', event)
          console.log('[Auth] User ID:', currentUser?.id ?? null)
          console.log('[Auth] Is authenticated:', !!currentUser)
        }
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

    if (error) throw error

    // The auth listener will update the user state
    if (__DEV__) {
      console.log('[Auth] Sign-in successful')
    }
  }

  // Sign out the current user
  const signOut = async () => {
    const { error } = await supabase.auth.signOut()

    // Keep errors available to the calling screen
    if (error) throw error

    // The auth listener handles user state and cache cleanup
    if (__DEV__) {
      console.log('[Auth] Sign-out successful')
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

// Access authentication state from components inside AuthProvider
export const useAuth = () => {
  const ctx = useContext(AuthContext)

  // Ensure the hook is used inside AuthProvider
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider')
  }

  return ctx
}