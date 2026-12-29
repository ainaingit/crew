import { useEffect } from 'react'
import { Redirect, router } from 'expo-router'
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native'

import { useAuth } from '../../auth/AuthContext'

export default function Index() {
  const { user, loading } = useAuth()

  // Log the authentication state when it changes
  useEffect(() => {
    if (!__DEV__ || loading) return

    if (user) {
      console.log('[Welcome] User is authenticated:', user.id)
    } else {
      console.log('[Welcome] No active session')
    }
  }, [user, loading])

  // Wait for Supabase to restore the initial session
  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#000000" />
      </View>
    )
  }

  // Redirect authenticated users to the main tabs
  if (user) {
    return <Redirect href="/(tabs)/home" />
  }

  // Open the login screen when the Crew logo is pressed
  return (
    <View style={styles.container}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Continue to login"
        onPress={() => router.push('/login')}
        style={({ pressed }) => ({
          opacity: pressed ? 0.6 : 1,
        })}
      >
        <Text style={styles.logo}>CREW</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  logo: {
    fontSize: 64,
    fontWeight: '900',
    letterSpacing: 6,
    color: '#000000',
  },
})