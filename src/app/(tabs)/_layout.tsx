import { NativeTabs } from 'expo-router/native-tabs'
import { Redirect } from 'expo-router'
import { ActivityIndicator, StyleSheet, View } from 'react-native'

import { useAuth } from '../../../auth/AuthContext'

export default function TabsLayout() {
  const { user, loading } = useAuth()

  // Wait for the initial session to be restored
  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#139B79" />
      </View>
    )
  }

  // Redirect signed-out users to the welcome screen
  if (!user) {
    return <Redirect href="/" />
  }

  return (
    <NativeTabs >
      {/* Home tab */}
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Icon sf="house" md="home" />
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      {/* Messages tab */}
      <NativeTabs.Trigger name="messages">
        <NativeTabs.Trigger.Icon
          sf="bubble.left.and.bubble.right"
          md="forum"
        />
        <NativeTabs.Trigger.Label>Messages</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      {/* Settings tab */}
      <NativeTabs.Trigger name="settings">
        <NativeTabs.Trigger.Icon sf="gearshape" md="settings" />
        <NativeTabs.Trigger.Label>Settings</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  )
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
})