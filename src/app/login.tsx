import { useState } from 'react'
import { Redirect } from 'expo-router'
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { useAuth } from '../../auth/AuthContext'

export default function Login() {
  // Get authentication state and methods from AuthContext
  const { user, loading, signIn } = useAuth()

  // Store the email and password entered by the user
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  // Track the login request and any error messages
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  // Handle the sign-in button press
  const handleLogin = async () => {
    // Prevent duplicate login requests
    if (submitting) return

    // Validate the form before signing in
    if (!email.trim() || !password) {
      setError('Please enter your email and password.')
      return
    }

    // Reset errors and show the loading indicator
    setError('')
    setSubmitting(true)

    try {
      // Call the signIn function from AuthContext
      await signIn(email.trim(), password)

      // AuthContext updates the user after a successful login
    } catch (err) {
      // Display the authentication error
      setError(
        err instanceof Error ? err.message : 'Unable to sign in.'
      )
    } finally {
      // Stop the button's loading indicator
      setSubmitting(false)
    }
  }

  // Wait for Supabase to restore the initial session
  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#139B79" />
      </View>
    )
  }

  // Redirect authenticated users to the main tabs
  if (user) {
    return <Redirect href="/(tabs)/home" />
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.container}>
          {/* Crew branding */}
          <Text style={styles.logo}>CREW</Text>

          {/* Welcome message */}
          <Text style={styles.title}>Welcome back</Text>

          <Text style={styles.subtitle}>
            Sign in to your Crew account
          </Text>

          {/* Email input */}
          <Text style={styles.label}>Email</Text>

          <TextInput
            style={styles.input}
            placeholder="you@example.com"
            placeholderTextColor="#999999"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="email-address"
            autoComplete="email"
            editable={!submitting}
          />

          {/* Password input */}
          <Text style={styles.label}>Password</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your password"
            placeholderTextColor="#999999"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="current-password"
            editable={!submitting}
            returnKeyType="go"
            onSubmitEditing={handleLogin}
          />

          {/* Display authentication errors */}
          {error ? (
            <Text style={styles.error} accessibilityRole="alert">
              {error}
            </Text>
          ) : null}

          {/* Sign in button */}
          <Pressable
            onPress={handleLogin}
            disabled={submitting}
            accessibilityRole="button"
            accessibilityState={{ disabled: submitting }}
            style={({ pressed }) => [
              styles.loginButton,
              pressed && styles.pressed,
              submitting && styles.disabled,
            ]}
          >
            {/* Show a spinner while signing in */}
            {submitting ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.buttonText}>Sign in</Text>
            )}
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  flex: {
    flex: 1,
  },

  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },

  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 28,
    paddingBottom: 40,
  },

  logo: {
    fontSize: 48,
    fontWeight: '900',
    letterSpacing: 5,
    color: '#139B79',
    marginBottom: 32,
  },

  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#171717',
  },

  subtitle: {
    fontSize: 16,
    color: '#666666',
    marginTop: 8,
    marginBottom: 28,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
  },

  input: {
    height: 54,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#171717',
    marginBottom: 20,
    backgroundColor: '#FAFAFA',
  },

  error: {
    color: '#B00020',
    fontSize: 14,
    marginBottom: 12,
  },

  loginButton: {
    height: 54,
    backgroundColor: '#000000',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },

  pressed: {
    opacity: 0.8,
  },

  disabled: {
    opacity: 0.6,
  },
})