import { Tabs } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        // Hide the default header
        headerShown: false,

        // Set the active and inactive tab colors
        tabBarActiveTintColor: '#139B79',
        tabBarInactiveTintColor: '#999999',

        // Customize the tab bar
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#EEEEEE',
        },
      }}
    >
      {/* Home screen */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',

          // Show a filled icon when the tab is active
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? 'home' : 'home-outline'}
              size={size}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  )
}