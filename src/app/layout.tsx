import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'RandevuAI - WhatsApp AI Randevu Sistemi',
  description: 'Türk güzellik salonları için B2B SaaS WhatsApp AI randevu sistemi',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  )
}
