import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { data, error } = await supabase
    .from('appointments')
    .select(`
      *,
      staff:staff_id (*),
      service:service_id (*),
      customer:customer_id (*)
    `)
    .eq('id', params.id)
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 404 })
  }

  return NextResponse.json(data)
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  const body = await request.json()
  
  const updateData: any = {
    updated_at: new Date().toISOString()
  }

  if (body.staff_id !== undefined) updateData.staff_id = body.staff_id
  if (body.service_id !== undefined) updateData.service_id = body.service_id
  if (body.appointment_date !== undefined) updateData.appointment_date = body.appointment_date
  if (body.appointment_time !== undefined) updateData.appointment_time = body.appointment_time
  if (body.status !== undefined) updateData.status = body.status
  if (body.notes !== undefined) updateData.notes = body.notes

  const { data, error } = await supabase
    .from('appointments')
    .update(updateData)
    .eq('id', params.id)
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

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { error } = await supabase
    .from('appointments')
    .delete()
    .eq('id', params.id)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ message: 'Appointment deleted' })
}
