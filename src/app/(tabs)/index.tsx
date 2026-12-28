import { useState } from 'react'
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { useAuth } from '../../../auth/AuthContext'
import { queryClient } from '../../../lib/QueryClient'

// Temporary data for the home screen
const activities = [
  { id: '1', title: 'Football', category: 'Sports' },
  { id: '2', title: 'Coffee meetup', category: 'Social' },
  { id: '3', title: 'Hiking', category: 'Outdoors' },
  { id: '4', title: 'Gaming night', category: 'Gaming' },
  { id: '5', title: 'Study group', category: 'Education' },
  { id: '6', title: 'Basketball', category: 'Sports' },
]

export default function HomeScreen() {
  const { signOut } = useAuth()
  const [signingOut, setSigningOut] = useState(false)

  // Sign out and clear the shared query cache
  const handleSignOut = async () => {
    if (signingOut) return

    setSigningOut(true)

    try {
      await signOut()

      // Remove cached queries and mutations
      queryClient.clear()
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
    <SafeAreaView style={styles.safeArea}>
      {/* Screen header */}
      <View style={styles.header}>
        <Text style={styles.logo}>CREW</Text>
        <Text style={styles.subtitle}>Discover activities</Text>
      </View>

      {/* Display two cards per row */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
      >
        {activities.map((activity) => (
          <View key={activity.id} style={styles.card}>
            <Text style={styles.category}>
              {activity.category}
            </Text>

            <Text style={styles.cardTitle}>
              {activity.title}
            </Text>
          </View>
        ))}
      </ScrollView>

      {/* Sign out button */}
      <View style={styles.footer}>
        <Pressable
          onPress={handleSignOut}
          disabled={signingOut}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.signOutButton,
            (pressed || signingOut) && styles.dimmed,
          ]}
        >
          {signingOut ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.buttonText}>Sign out</Text>
          )}
        </Pressable>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },

  logo: {
    fontSize: 32,
    fontWeight: '900',
    letterSpacing: 4,
    color: '#139B79',
  },

  subtitle: {
    fontSize: 16,
    color: '#666666',
    marginTop: 6,
  },

  scroll: {
    flex: 1,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 12,
  },

  card: {
    // Leave room for the gap between columns
    width: '48%',
    minHeight: 120,
    backgroundColor: '#F5F5F5',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    padding: 16,
    justifyContent: 'center',
  },

  category: {
    fontSize: 12,
    fontWeight: '600',
    color: '#139B79',
    marginBottom: 8,
  },

  cardTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#171717',
  },

  footer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },

  signOutButton: {
    height: 54,
    backgroundColor: '#000000',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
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