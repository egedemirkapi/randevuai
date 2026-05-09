import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const businessId = searchParams.get('business_id')
  const staffId = searchParams.get('staff_id')
  const customerId = searchParams.get('customer_id')
  const date = searchParams.get('date')
  const status = searchParams.get('status')

  let query = supabase
    .from('appointments')
    .select(`
      *,
      staff:staff_id (*),
      service:service_id (*),
      customer:customer_id (*)
    `)
    .order('appointment_date', { ascending: true })
    .order('appointment_time', { ascending: true })

  if (businessId) {
    query = query.eq('business_id', businessId)
  }

  if (staffId) {
    query = query.eq('staff_id', staffId)
  }

  if (customerId) {
    query = query.eq('customer_id', customerId)
  }

  if (date) {
    query = query.eq('appointment_date', date)
  }

  if (status) {
    query = query.eq('status', status)
  }

  const { data, error } = await query

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}

export async function POST(request: Request) {
  const body = await request.json()
  
  const { data, error } = await supabase
    .from('appointments')
    .insert([{
      business_id: body.business_id,
      staff_id: body.staff_id,
      service_id: body.service_id,
      customer_id: body.customer_id,
      appointment_date: body.appointment_date,
      appointment_time: body.appointment_time,
      status: body.status || 'pending',
      source: body.source || 'manual',
      notes: body.notes
    }])
    .select(`
      *,
      staff:staff_id (*),
      service:service_id (*),
      customer:customer_id (*)
    `)
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}
