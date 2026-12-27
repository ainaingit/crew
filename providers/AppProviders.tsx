import { type ReactNode } from 'react'
import { StyleSheet } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { QueryClientProvider } from '@tanstack/react-query'

import { AuthProvider } from '../auth/AuthContext'
import { queryClient } from '../lib/QueryClient'

interface AppProvidersProps {
  children: ReactNode
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    // Enable gesture handling throughout the app
    <GestureHandlerRootView style={styles.container}>
      {/* Provide the shared QueryClient to all screens */}
      <QueryClientProvider client={queryClient}>
        {/* Provide authentication state to all screens */}
        <AuthProvider>
          {children}
        </AuthProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  )
}

const styles = StyleSheet.create({
  container: {
    // Make the root view fill the screen
    flex: 1,
  },
})