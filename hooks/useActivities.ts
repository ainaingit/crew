import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'

import {
  createActivity,
  getActivities,
} from '../services/activityService'

// Define reusable query keys
export const activityKeys = {
  all: ['activities'] as const,
}

// Fetch and cache activities
export function useActivities() {
  return useQuery({
    queryKey: activityKeys.all,
    queryFn: getActivities,
  })
}

// Create an activity and refresh the cached list
export function useCreateActivity() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createActivity,

    // Refresh activities after a successful creation
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: activityKeys.all,
      })
    },

    // Avoid automatically creating duplicate activities
    retry: 0,
  })
}