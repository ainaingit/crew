// database/supabase.ts

// Provide URL and URLSearchParams support for React Native
import 'react-native-url-polyfill/auto'

import AsyncStorage from '@react-native-async-storage/async-storage'
import { createClient } from '@supabase/supabase-js'

// Read Supabase credentials from Expo environment variables
const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL
const SUPABASE_KEY = process.env.EXPO_PUBLIC_SUPABASE_KEY

// Fail early if the environment variables are missing
if (!SUPABASE_URL || !SUPABASE_KEY) {
  throw new Error(
    'Missing Supabase environment variables. ' +
    'Please define EXPO_PUBLIC_SUPABASE_URL and ' +
    'EXPO_PUBLIC_SUPABASE_KEY in your .env file.'
  )
}

// Create a single Supabase client for the entire application
export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: {
    // Persist the authentication session on the device
    storage: AsyncStorage,

    // Enable automatic access token refresh
    autoRefreshToken: true,

    // Keep the user signed in after closing the app
    persistSession: true,

    // Disable automatic session detection from browser URLs
    // Handle authentication deep links explicitly when needed
    detectSessionInUrl: false,
  },
})