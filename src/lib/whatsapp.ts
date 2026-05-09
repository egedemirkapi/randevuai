// Send a WhatsApp message
export async function sendWhatsAppMessage(to: string, message: string) {
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN

  if (!phoneNumberId || !accessToken) {
    throw new Error('WhatsApp credentials not configured')
  }

  const response = await fetch(
    `https://graph.facebook.com/v21.0/${phoneNumberId}/messages`,
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: to,
        type: 'text',
        text: { body: message }
      })
    }
  )
  
  const data = await response.json()
  
  if (!response.ok) {
    throw new Error(`WhatsApp API error: ${JSON.stringify(data)}`)
  }
  
  return data
}

// WhatsApp message format
export type WhatsAppMessage = {
  from: string
  id: string
  timestamp: string
  text: {
    body: string
  }
  type: 'text' | 'image' | 'audio' | 'video' | 'document'
}

// Webhook entry structure
export type WhatsAppWebhookEntry = {
  id: string
  changes: Array<{
    value: {
      messaging_product: 'whatsapp'
      metadata: {
        display_phone_number: string
        phone_number_id: string
      }
      contacts?: Array<{
        profile: {
          name: string
        }
        wa_id: string
      }>
      messages?: WhatsAppMessage[]
      statuses?: Array<{
        id: string
        status: 'sent' | 'delivered' | 'read' | 'failed'
        timestamp: string
        recipient_id: string
      }>
    }
    field: 'messages'
  }>
}

export type WhatsAppWebhookBody = {
  object: 'whatsapp_business_account'
  entry: WhatsAppWebhookEntry[]
}
