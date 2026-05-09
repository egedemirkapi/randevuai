import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export type Business = {
  id: string
  name: string
  phone: string
  address: string | null
  logo_url: string | null
  working_hours: Record<string, any>
  settings: Record<string, any>
  created_at: string
  updated_at: string
}

export type Staff = {
  id: string
  business_id: string
  name: string
  phone: string | null
  schedule: Record<string, any>
  services: string[]
  is_active: boolean
  created_at: string
}

export type Service = {
  id: string
  business_id: string
  name: string
  duration_minutes: number
  price: number
  description: string | null
  is_active: boolean
  created_at: string
}

export type Customer = {
  id: string
  business_id: string
  name: string
  phone: string
  email: string | null
  notes: string | null
  created_at: string
}

export type Appointment = {
  id: string
  business_id: string
  staff_id: string
  service_id: string | null
  customer_id: string
  appointment_date: string
  appointment_time: string
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'no_show'
  source: 'manual' | 'whatsapp' | 'widget' | 'phone'
  notes: string | null
  created_at: string
  updated_at: string
}

export type Conversation = {
  id: string
  business_id: string
  customer_phone: string
  messages: any[]
  status: 'active' | 'resolved' | 'pending'
  last_message_at: string
  created_at: string
}
