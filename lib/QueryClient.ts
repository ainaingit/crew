import { QueryClient } from '@tanstack/react-query'

// Create a single QueryClient instance for the entire app
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Consider cached data fresh for 60 seconds
      staleTime: 60 * 1000,

      // Keep inactive queries in the cache for 5 minutes
      gcTime: 5 * 60 * 1000,

      // Retry failed queries twice
      retry: 2,
    },

    mutations: {
      // Avoid automatically retrying write operations
      retry: 0,
    },
  },
})