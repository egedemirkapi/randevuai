export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">RandevuAI</h1>
        <p className="text-lg text-gray-600 mb-8">
          WhatsApp AI Randevu Sistemi - API Endpoints
        </p>
        
        <div className="space-y-4">
          <div className="p-4 border rounded-lg">
            <h2 className="font-semibold mb-2">Businesses</h2>
            <ul className="text-sm space-y-1 text-gray-600">
              <li>GET /api/businesses</li>
              <li>POST /api/businesses</li>
              <li>GET /api/businesses/[id]</li>
              <li>PUT /api/businesses/[id]</li>
              <li>DELETE /api/businesses/[id]</li>
            </ul>
          </div>

          <div className="p-4 border rounded-lg">
            <h2 className="font-semibold mb-2">Services</h2>
            <ul className="text-sm space-y-1 text-gray-600">
              <li>GET /api/services?business_id=xxx</li>
              <li>POST /api/services</li>
              <li>GET /api/services/[id]</li>
              <li>PUT /api/services/[id]</li>
              <li>DELETE /api/services/[id]</li>
            </ul>
          </div>

          <div className="p-4 border rounded-lg">
            <h2 className="font-semibold mb-2">Staff</h2>
            <ul className="text-sm space-y-1 text-gray-600">
              <li>GET /api/staff?business_id=xxx</li>
              <li>POST /api/staff</li>
              <li>GET /api/staff/[id]</li>
              <li>PUT /api/staff/[id]</li>
              <li>DELETE /api/staff/[id]</li>
            </ul>
          </div>

          <div className="p-4 border rounded-lg">
            <h2 className="font-semibold mb-2">Customers</h2>
            <ul className="text-sm space-y-1 text-gray-600">
              <li>GET /api/customers?business_id=xxx&phone=xxx</li>
              <li>POST /api/customers</li>
              <li>GET /api/customers/[id]</li>
              <li>PUT /api/customers/[id]</li>
              <li>DELETE /api/customers/[id]</li>
            </ul>
          </div>

          <div className="p-4 border rounded-lg">
            <h2 className="font-semibold mb-2">Appointments</h2>
            <ul className="text-sm space-y-1 text-gray-600">
              <li>GET /api/appointments?business_id=xxx&date=xxx&status=xxx</li>
              <li>POST /api/appointments</li>
              <li>GET /api/appointments/[id]</li>
              <li>PUT /api/appointments/[id]</li>
              <li>DELETE /api/appointments/[id]</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  )
}
