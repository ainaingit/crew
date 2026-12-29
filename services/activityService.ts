import { supabase } from '../utils/supabase'
import type {
  Activity,
  CreateActivityInput,
} from '../types/activity'

// Fetch published activities
export async function getActivities(): Promise<Activity[]> {
  const { data, error } = await supabase
    .from('activities')
    .select('*')
    .eq('status', 'published')
    .order('starts_at', { ascending: true })

  // Pass database errors to TanStack Query
  if (error) throw error

  return data ?? []
}

// Create a new activity
export async function createActivity(
  input: CreateActivityInput
): Promise<Activity> {
  const { data, error } = await supabase
    .from('activities')
    .insert(input)
    .select()
    .single()

  // Pass database errors to TanStack Query
  if (error) throw error

  return data as Activity
}