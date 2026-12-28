import { useState } from 'react'
import {
  ActivityIndicator,
  Alert,
  Pressable,
  StyleSheet,
  Text,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'

import { useAuth } from '../../../auth/AuthContext'

export default function SettingsScreen() {
  // Get the current user and sign-out function
  const { user, signOut } = useAuth()

  // Track the sign-out request
  const [signingOut, setSigningOut] = useState(false)

  // Sign out through the authentication context
  const handleSignOut = async () => {
    if (signingOut) return

    setSigningOut(true)

    try {
      await signOut()

      // AuthContext clears the query cache on SIGNED_OUT
      // The tabs layout redirects the user to the welcome screen
    } catch (error) {
      Alert.alert(
        'Sign out failed',
        error instanceof Error ? error.message : 'Please try again.'
      )
    } finally {
      setSigningOut(false)
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Screen header */}
      <Text style={styles.title}>Settings</Text>
      <Text style={styles.subtitle}>
        Manage your Crew account
      </Text>

      {/* Account information */}
      <Text style={styles.sectionTitle}>Account</Text>

      <Text style={styles.email}>
        {user?.email ?? 'No email available'}
      </Text>

      {/* Sign-out button */}
      <Pressable
        onPress={handleSignOut}
        disabled={signingOut}
        accessibilityRole="button"
        accessibilityState={{ disabled: signingOut }}
        style={({ pressed }) => [
          styles.signOutButton,
          (pressed || signingOut) && styles.dimmed,
        ]}
      >
        {signingOut ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <>
            <Ionicons name="log-out-outline" size={22} color="#FFFFFF" />
            <Text style={styles.buttonText}>Sign out</Text>
          </>
        )}
      </Pressable>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#171717',
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    marginTop: 6,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#171717',
    marginTop: 32,
    marginBottom: 8,
  },
  email: {
    fontSize: 16,
    color: '#666666',
  },
  signOutButton: {
    marginTop: 'auto',
    height: 54,
    backgroundColor: '#000000',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  dimmed: {
    opacity: 0.6,
  },
})