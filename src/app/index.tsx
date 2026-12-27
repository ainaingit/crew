import { Redirect } from 'expo-router'
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native'

import { useAuth } from '../../auth/AuthContext'

export default function Index() {
  const { user, loading } = useAuth()

  // Wait for Supabase to restore the initial session
  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#E57373" />
      </View>
    )
  }

  // Redirect authenticated users to the main tabs
  if (user) {
    return <Redirect href="/(tabs)" />
  }

  // Display the Crew logo for unauthenticated users
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>CREW</Text>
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
    color: '#580909', // S red
  },
})