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
      >
       <Stack.Screen name="index" />

        {/* Login screen */}
        <Stack.Screen
          name="login"
          options={{
            animation: 'fade',
          }}
        />

      </Stack>
    </AppProviders>
  )
}