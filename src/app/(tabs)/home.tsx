import { useEffect, useState, type ReactNode } from 'react'
import {
  ActivityIndicator,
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
import {
  GlassView,
  isLiquidGlassAvailable,
  isGlassEffectAPIAvailable,
} from 'expo-glass-effect'
import { LinearGradient } from 'expo-linear-gradient'

import { useActivities } from '../../../hooks/useActivities'

const CREW_RED = '#BE0909'

// Check whether native Liquid Glass is supported
const supportsGlass =
  Platform.OS === 'ios' &&
  isLiquidGlassAvailable() &&
  isGlassEffectAPIAvailable()

// Reusable glass surface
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
        colorScheme="light"
        style={style}
      >
        {children}
      </GlassView>
    )
  }

  // Fallback for devices without Liquid Glass
  return (
    <View style={[style, styles.glassFallback]}>
      {children}
    </View>
  )
}

export default function HomeScreen() {
  // Fetch activities from Supabase
  const {
    data: activities = [],
    isLoading,
    isError,
    error,
    refetch,
    isRefetching,
  } = useActivities()

  // Store search input
  const [search, setSearch] = useState('')
  const [searchTerm, setSearchTerm] = useState('')

  // Log database errors in development
  useEffect(() => {
    if (__DEV__ && isError) {
      console.error('[Activities] Fetch failed:', error)
    }
  }, [isError, error])

  // Apply the search filter
  const handleSearch = () => {
    setSearchTerm(search.trim())
  }

  // Clear the search filter
  const clearSearch = () => {
    setSearch('')
    setSearchTerm('')
  }

  // Filter activities by title or category
  const filteredActivities = activities.filter((activity) => {
    const term = searchTerm.toLowerCase()

    return (
      activity.title.toLowerCase().includes(term) ||
      activity.category.toLowerCase().includes(term)
    )
  })

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={['top', 'left', 'right']}
    >
      <View style={styles.screen}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          stickyHeaderIndices={[1]}
        >
          {/* Header scrolls out of view */}
          <View style={styles.header}>
            <Text style={styles.logo}>CREW</Text>

            <Text style={styles.subtitle}>
              Discover activities
            </Text>
          </View>

          {/* Sticky search header */}
          <View style={styles.stickyHeader}>
            <View style={styles.searchRow}>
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
                  onChangeText={(text) => {
                    setSearch(text)

                    // Reset the filter when the input is cleared
                    if (!text.trim()) {
                      setSearchTerm('')
                    }
                  }}
                  onSubmitEditing={handleSearch}
                  returnKeyType="search"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </GlassSurface>

              {/* Search button */}
              <GlassSurface style={styles.searchButton}>
                <Pressable
                  onPress={handleSearch}
                  accessibilityRole="button"
                  accessibilityLabel="Search activities"
                  style={({ pressed }) => [
                    styles.searchButtonContent,
                    pressed && styles.pressed,
                  ]}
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

          {/* Loading state */}
          {isLoading ? (
            <View style={styles.stateContainer}>
              <ActivityIndicator
                size="large"
                color={CREW_RED}
              />

              <Text style={styles.stateText}>
                Loading activities...
              </Text>
            </View>

          ) : isError && activities.length === 0 ? (

            /* Error state */
            <View style={styles.stateContainer}>
              <Ionicons
                name="alert-circle-outline"
                size={40}
                color={CREW_RED}
              />

              <Text style={styles.stateTitle}>
                Could not load activities
              </Text>

              <Text style={styles.stateText}>
                Please try again.
              </Text>

              {/* Show the actual error during development */}
              {__DEV__ && error && (
                <View style={styles.debugBox}>
                  <Text style={styles.debugTitle}>
                    Development error
                  </Text>

                  <Text selectable style={styles.debugText}>
                    {error.message}
                  </Text>
                </View>
              )}

              {/* Retry request */}
              <Pressable
                onPress={() => refetch()}
                disabled={isRefetching}
                accessibilityRole="button"
                style={styles.retryButton}
              >
                {isRefetching ? (
                  <ActivityIndicator color={CREW_RED} />
                ) : (
                  <Text style={styles.retryText}>
                    Try again
                  </Text>
                )}
              </Pressable>
            </View>

          ) : filteredActivities.length === 0 ? (

            /* Empty state */
            <View style={styles.stateContainer}>
              <Ionicons
                name="calendar-outline"
                size={40}
                color={CREW_RED}
              />

              <Text style={styles.stateTitle}>
                {searchTerm
                  ? 'No matching activities'
                  : 'No activities yet'}
              </Text>

              <Text style={styles.stateText}>
                {searchTerm
                  ? 'Try another title or category.'
                  : 'New activities will appear here.'}
              </Text>

              {searchTerm ? (
                <Pressable
                  onPress={clearSearch}
                  accessibilityRole="button"
                  style={styles.retryButton}
                >
                  <Text style={styles.retryText}>
                    Clear search
                  </Text>
                </Pressable>
              ) : null}
            </View>

          ) : (

            /* Activities fetched from Supabase */
            <View style={styles.grid}>
              {filteredActivities.map((activity) => (
                <View
                  key={activity.id}
                  style={styles.card}
                >
                  <Text style={styles.category}>
                    {activity.category}
                  </Text>

                  <Text
                    style={styles.cardTitle}
                    numberOfLines={2}
                  >
                    {activity.title}
                  </Text>

                  {/* Activity location */}
                  <View style={styles.locationRow}>
                    <Ionicons
                      name="location-outline"
                      size={15}
                      color="#666666"
                    />

                    <Text
                      style={styles.locationText}
                      numberOfLines={1}
                    >
                      {activity.location_name}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </ScrollView>

        {/* Fade cards near the bottom */}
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

  pressed: {
    backgroundColor: 'rgba(190,9,9,0.08)',
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 12,
    rowGap: 12,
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

  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 8,
  },

  locationText: {
    flex: 1,
    fontSize: 13,
    color: '#666666',
  },

  stateContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    gap: 12,
  },

  stateTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#171717',
    textAlign: 'center',
  },

  stateText: {
    fontSize: 15,
    color: '#666666',
    textAlign: 'center',
  },

  retryButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#FDEEEE',
  },

  retryText: {
    fontSize: 15,
    fontWeight: '600',
    color: CREW_RED,
  },

  debugBox: {
    alignSelf: 'stretch',
    backgroundColor: '#FFF0F0',
    borderRadius: 12,
    padding: 16,
    gap: 8,
  },

  debugTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: CREW_RED,
  },

  debugText: {
    fontSize: 13,
    color: '#333333',
  },

  bottomFade: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 70,
  },
})