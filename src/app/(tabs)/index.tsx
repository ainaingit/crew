import { useState, type ReactNode } from 'react'
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import { GlassView, isLiquidGlassAvailable } from 'expo-glass-effect'
import { LinearGradient } from 'expo-linear-gradient'

const CREW_RED = '#BE0909'

// Temporary activity data
const activities = [
  { id: '1', title: 'Football', category: 'Sports' },
  { id: '2', title: 'Coffee meetup', category: 'Social' },
  { id: '3', title: 'Hiking', category: 'Outdoors' },
  { id: '4', title: 'Gaming night', category: 'Gaming' },
  { id: '5', title: 'Study group', category: 'Education' },
  { id: '6', title: 'Basketball', category: 'Sports' },
]

// Use native Liquid Glass when available
const supportsGlass =
  Platform.OS === 'ios' && isLiquidGlassAvailable()

function GlassSurface({
  children,
  style,
}: {
  children: ReactNode
  style: StyleProp<ViewStyle>
}) {
  if (supportsGlass) {
    return (
      <GlassView
        glassEffectStyle="regular"
        style={style}
      >
        {children}
      </GlassView>
    )
  }

  // Provide a translucent appearance on other devices
  return (
    <View style={[style, styles.glassFallback]}>
      {children}
    </View>
  )
}

export default function HomeScreen() {
  const [search, setSearch] = useState('')

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={['top', 'left', 'right']}
    >
      <View style={styles.screen}>
        <ScrollView
          style={styles.scroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          stickyHeaderIndices={[1]}
          contentContainerStyle={styles.scrollContent}
        >
          {/* This section scrolls out of view */}
          <View style={styles.header}>
            <Text style={styles.logo}>CREW</Text>
            <Text style={styles.subtitle}>
              Discover activities
            </Text>
          </View>

          {/* This section stays pinned while scrolling */}
          <View style={styles.stickyHeader}>
            <View style={styles.searchRow}>
              {/* Liquid Glass search input */}
              <GlassSurface style={styles.searchBar}>
                <Ionicons
                  name="search-outline"
                  size={21}
                  color="#666666"
                />

                <TextInput
                  style={styles.input}
                  placeholder="Search activities"
                  placeholderTextColor="#888888"
                  value={search}
                  onChangeText={setSearch}
                  returnKeyType="search"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </GlassSurface>

              {/* Search icon button for visual preview */}
              <GlassSurface style={styles.searchButton}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Search"
                  style={styles.searchButtonContent}
                >
                  <Ionicons
                    name="search"
                    size={23}
                    color={CREW_RED}
                  />
                </Pressable>
              </GlassSurface>
            </View>
          </View>

          {/* Activity cards */}
          <View style={styles.grid}>
            {activities.map((activity) => (
              <View
                key={activity.id}
                style={styles.card}
              >
                <Text style={styles.category}>
                  {activity.category}
                </Text>

                <Text style={styles.cardTitle}>
                  {activity.title}
                </Text>
              </View>
            ))}
          </View>
        </ScrollView>

        {/* Fade cards near the bottom of the screen */}
        <LinearGradient
          pointerEvents="none"
          colors={[
            'rgba(255,255,255,0)',
            'rgba(255,255,255,0.65)',
            '#FFFFFF',
          ]}
          style={styles.bottomFade}
        />
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  screen: {
    flex: 1,
  },

  scroll: {
    flex: 1,
  },

  scrollContent: {
    paddingBottom: 90,
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 18,
  },

  logo: {
    fontSize: 42,
    fontWeight: '900',
    letterSpacing: 5,
    color: CREW_RED,
  },

  subtitle: {
    fontSize: 17,
    color: '#666666',
    marginTop: 6,
  },

  stickyHeader: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    zIndex: 10,
  },

  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  searchBar: {
    flex: 1,
    height: 54,
    borderRadius: 27,
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 10,
  },

  input: {
    flex: 1,
    fontSize: 16,
    color: '#171717',
    paddingVertical: 0,
  },

  searchButton: {
    width: 54,
    height: 54,
    borderRadius: 27,
    overflow: 'hidden',
  },

  searchButtonContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  glassFallback: {
    backgroundColor: 'rgba(235,235,235,0.85)',
    borderWidth: 1,
    borderColor: 'rgba(210,210,210,0.8)',
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 12,
    gap: 12,
  },

  card: {
    width: '48%',
    minHeight: 150,
    backgroundColor: '#F5F5F5',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    padding: 16,
    justifyContent: 'flex-end',
  },

  category: {
    fontSize: 13,
    fontWeight: '600',
    color: CREW_RED,
    marginBottom: 8,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#171717',
  },

  bottomFade: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 70,
  },
})