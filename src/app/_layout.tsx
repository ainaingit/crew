import { Stack } from 'expo-router'
import { AppProviders } from '../../providers/AppProviders'

export default function RootLayout() {
  return (
    // Make authentication and query state available to all routes
    <AppProviders>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      />
    </AppProviders>
  )
}