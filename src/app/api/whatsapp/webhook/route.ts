import { NextResponse } from 'next/server'

// GET - Webhook verification (Meta sends this when setting up webhook)
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  
  const mode = searchParams.get('hub.mode')
  const token = searchParams.get('hub.verify_token')
  const challenge = searchParams.get('hub.challenge')
  
  if (mode === 'subscribe' && token === process.env.WHATSAPP_VERIFY_TOKEN) {
    console.log('Webhook verified')
    return new NextResponse(challenge, { status: 200 })
  }
  
  return NextResponse.json({ error: 'Verification failed' }, { status: 403 })
}

// POST - Receive incoming messages
export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    console.log('Webhook received:', JSON.stringify(body, null, 2))
    
    // Check if this is a message event
    if (body.entry?.[0]?.changes?.[0]?.value?.messages?.[0]) {
      const message = body.entry[0].changes[0].value.messages[0]
      const from = message.from // Customer phone number
      const messageText = message.text?.body // Message content
      const messageId = message.id
      
      console.log('Message from:', from)
      console.log('Message text:', messageText)
      console.log('Message ID:', messageId)
      
      // TODO: Process message with Groq AI
      // TODO: Save to conversations table
      // TODO: Send response back via WhatsApp
      
      // For now, just acknowledge receipt
      return NextResponse.json({ status: 'received' })
    }
    
    return NextResponse.json({ status: 'ignored' })
  } catch (error: any) {
    console.error('Webhook error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
