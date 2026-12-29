import { NativeTabs } from 'expo-router/native-tabs'
import { Redirect } from 'expo-router'
import { ActivityIndicator, StyleSheet, View } from 'react-native'

import { useAuth } from '../../../auth/AuthContext'

export default function TabsLayout() {
  const { user, loading } = useAuth() // Get the current authentication state

  if (loading) { // Wait for Supabase to restore the session
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#BE0909" />
      </View>
    )
  }

  if (!user) { // Redirect signed-out users to the welcome screen
    return <Redirect href="/" />
  }

  return (
    <NativeTabs
      minimizeBehavior="onScrollDown" // Collapse tabs when scrolling down on iOS 26+
      tintColor="#BE0909" // Crew's active tab color
    >
      {/* Home tab */}
      <NativeTabs.Trigger name="home"> {/* Matches home.tsx */}
        <NativeTabs.Trigger.Icon
          sf="house" // iOS icon
          md="home" // Android icon
        />
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      {/* Messages tab */}
      <NativeTabs.Trigger name="messages"> {/* Matches messages.tsx */}
        <NativeTabs.Trigger.Icon
          sf="bubble.left.and.bubble.right" // iOS icon
          md="forum" // Android icon
        />
        <NativeTabs.Trigger.Label>Messages</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      {/* Settings tab */}
      <NativeTabs.Trigger name="settings"> {/* Matches settings.tsx */}
        <NativeTabs.Trigger.Icon
          sf="gearshape" // iOS icon
          md="settings" // Android icon
        />
        <NativeTabs.Trigger.Label>Settings</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  )
}

const styles = StyleSheet.create({
  loading: {
    flex: 1, // Fill the available screen
    justifyContent: 'center', // Center vertically
    alignItems: 'center', // Center horizontally
    backgroundColor: '#FFFFFF', // White background
  },
})