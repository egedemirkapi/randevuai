# RandevuAI - WhatsApp AI Randevu Sistemi

B2B SaaS WhatsApp AI booking system for Turkish beauty salons.

## Tech Stack

- **Frontend/Backend**: Next.js 14 with TypeScript
- **Database**: Supabase (PostgreSQL)
- **AI**: Groq API with Llama 3.1 70B
- **WhatsApp**: Meta Business API via 360dialog
- **Payments**: iyzico
- **Hosting**: Vercel

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file (copy from `.env.local.example`):
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
GROQ_API_KEY=your_groq_api_key
WHATSAPP_API_KEY=your_whatsapp_api_key
```

3. Run development server:
```bash
npm run dev
```

4. Visit `http://localhost:3000` to see the API documentation

## Database Schema

The project uses Supabase with the following tables:
- `businesses` - Salon/İşletme bilgileri
- `services` - Hizmetler (saç kesimi, makyaj, vb.)
- `staff` - Personel bilgileri
- `customers` - Müşteri bilgileri
- `appointments` - Randevular
- `conversations` - WhatsApp konuşmaları

## API Endpoints

### Businesses
- `GET /api/businesses` - Tüm işletmeleri listele
- `POST /api/businesses` - Yeni işletme oluştur
- `GET /api/businesses/[id]` - İşletme detayı
- `PUT /api/businesses/[id]` - İşletme güncelle
- `DELETE /api/businesses/[id]` - İşletme sil

### Services
- `GET /api/services?business_id=xxx` - Hizmetleri listele
- `POST /api/services` - Yeni hizmet oluştur
- `GET /api/services/[id]` - Hizmet detayı
- `PUT /api/services/[id]` - Hizmet güncelle
- `DELETE /api/services/[id]` - Hizmet sil

### Staff
- `GET /api/staff?business_id=xxx` - Personeli listele
- `POST /api/staff` - Yeni personel oluştur
- `GET /api/staff/[id]` - Personel detayı
- `PUT /api/staff/[id]` - Personel güncelle
- `DELETE /api/staff/[id]` - Personel sil

### Customers
- `GET /api/customers?business_id=xxx&phone=xxx` - Müşterileri listele
- `POST /api/customers` - Yeni müşteri oluştur
- `GET /api/customers/[id]` - Müşteri detayı
- `PUT /api/customers/[id]` - Müşteri güncelle
- `DELETE /api/customers/[id]` - Müşteri sil

### Appointments
- `GET /api/appointments?business_id=xxx&date=xxx&status=xxx` - Randevuları listele
- `POST /api/appointments` - Yeni randevu oluştur
- `GET /api/appointments/[id]` - Randevu detayı
- `PUT /api/appointments/[id]` - Randevu güncelle
- `DELETE /api/appointments/[id]` - Randevu sil

## Next Steps

1. ✅ Project setup with Next.js 14 + TypeScript
2. ✅ Supabase database with 6 tables
3. ✅ Environment variables configured
4. ✅ Supabase client setup
5. ✅ All API routes created (businesses, services, staff, customers, appointments)
6. 🔄 Build Turkish language dashboard UI
7. 🔄 Create calendar/booking interface
8. 🔄 Integrate Groq AI for WhatsApp
9. 🔄 Setup WhatsApp Business API webhook
10. 🔄 Build booking widget

## License

MIT
