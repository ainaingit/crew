// Define an activity returned by Supabase
export type Activity = {
  id: string
  creator_id: string
  title: string
  description: string
  category: string
  location_name: string
  latitude: number | null
  longitude: number | null
  starts_at: string
  ends_at: string | null
  max_members: number
  status: 'published' | 'cancelled' | 'completed'
  created_at: string
  updated_at: string
}

// Define the fields required to create an activity
export type CreateActivityInput = {
  title: string
  description: string
  category: string
  location_name: string
  latitude?: number | null
  longitude?: number | null
  starts_at: string
  ends_at?: string | null
  max_members: number
}