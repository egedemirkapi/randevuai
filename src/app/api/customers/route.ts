import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const businessId = searchParams.get('business_id')
  const phone = searchParams.get('phone')

  let query = supabase
    .from('customers')
    .select('*')
    .order('created_at', { ascending: false })

  if (businessId) {
    query = query.eq('business_id', businessId)
  }

  if (phone) {
    query = query.eq('phone', phone)
  }

  const { data, error } = await query

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}

export async function POST(request: Request) {
  const body = await request.json()
  
  // Check if customer already exists for this business and phone
  if (body.business_id && body.phone) {
    const { data: existing } = await supabase
      .from('customers')
      .select('*')
      .eq('business_id', body.business_id)
      .eq('phone', body.phone)
      .single()

    if (existing) {
      return NextResponse.json(existing)
    }
  }

  const { data, error } = await supabase
    .from('customers')
    .insert([{
      business_id: body.business_id,
      name: body.name,
      phone: body.phone,
      email: body.email,
      notes: body.notes
    }])
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}
