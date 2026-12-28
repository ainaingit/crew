import { StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'

export default function MessagesScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Screen header */}
      <Text style={styles.title}>Messages</Text>
      <Text style={styles.subtitle}>Your Crew conversations</Text>

      {/* Empty state */}
      <View style={styles.emptyState}>
        <Ionicons
          name="chatbubbles-outline"
          size={56}
          color="#BE0909"
        />

        <Text style={styles.emptyTitle}>No messages yet</Text>
        <Text style={styles.emptyText}>
          Your activity conversations will appear here.
        </Text>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingTop: 16,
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
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#171717',
    marginTop: 16,
  },
  emptyText: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    marginTop: 8,
  },
})