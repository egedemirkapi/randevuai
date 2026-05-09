'use client'

import { useEffect, useState } from 'react'
import type { Staff } from '@/lib/supabase'

const BUSINESS_ID = 'TEMP_BUSINESS_ID'

export default function StaffPage() {
  const [staff, setStaff] = useState<Staff[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingStaff, setEditingStaff] = useState<Staff | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    is_active: true,
  })

  useEffect(() => {
    fetchStaff()
  }, [])

  const fetchStaff = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/staff?business_id=${BUSINESS_ID}`)
      const data = await response.json()
      setStaff(data || [])
    } catch (error) {
      console.error('Error fetching staff:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const url = editingStaff ? `/api/staff/${editingStaff.id}` : '/api/staff'
      const method = editingStaff ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          business_id: BUSINESS_ID,
          schedule: {
            pazartesi: { start: '09:00', end: '18:00' },
            sali: { start: '09:00', end: '18:00' },
            carsamba: { start: '09:00', end: '18:00' },
            persembe: { start: '09:00', end: '18:00' },
            cuma: { start: '09:00', end: '18:00' },
            cumartesi: { start: '10:00', end: '16:00' },
            pazar: null,
          },
          services: [],
        }),
      })

      if (response.ok) {
        setShowForm(false)
        setEditingStaff(null)
        setFormData({
          name: '',
          phone: '',
          is_active: true,
        })
        fetchStaff()
      }
    } catch (error) {
      console.error('Error saving staff:', error)
    }
  }

  const handleEdit = (staffMember: Staff) => {
    setEditingStaff(staffMember)
    setFormData({
      name: staffMember.name,
      phone: staffMember.phone || '',
      is_active: staffMember.is_active,
    })
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (confirm('Bu çalışanı silmek istediğinize emin misiniz?')) {
      try {
        const response = await fetch(`/api/staff/${id}`, {
          method: 'DELETE',
        })
        if (response.ok) {
          fetchStaff()
        }
      } catch (error) {
        console.error('Error deleting staff:', error)
      }
    }
  }

  const getWorkingDays = (schedule: Record<string, any>): string[] => {
    const days: string[] = []
    const dayNames: Record<string, string> = {
      pazartesi: 'Pazartesi',
      sali: 'Salı',
      carsamba: 'Çarşamba',
      persembe: 'Perşembe',
      cuma: 'Cuma',
      cumartesi: 'Cumartesi',
      pazar: 'Pazar',
    }

    Object.keys(schedule).forEach((key) => {
      if (schedule[key] !== null) {
        days.push(dayNames[key] || key)
      }
    })

    return days
  }

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Çalışanlar</h1>
            <p className="mt-2 text-sm text-gray-600">
              Salon çalışanlarınızı yönetin
            </p>
          </div>
          <button
            onClick={() => {
              setEditingStaff(null)
              setFormData({
                name: '',
                phone: '',
                is_active: true,
              })
              setShowForm(true)
            }}
            className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
          >
            <svg
              className="h-5 w-5 mr-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            Yeni Çalışan Ekle
          </button>
        </div>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                {editingStaff ? 'Çalışan Düzenle' : 'Yeni Çalışan Ekle'}
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Ad Soyad
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Telefon
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.is_active}
                    onChange={(e) =>
                      setFormData({ ...formData, is_active: e.target.checked })
                    }
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                  />
                  <label className="ml-2 block text-sm text-gray-900">
                    Aktif
                  </label>
                </div>
                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false)
                      setEditingStaff(null)
                    }}
                    className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    İptal
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
                  >
                    {editingStaff ? 'Güncelle' : 'Ekle'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Staff Cards */}
      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
          <p className="mt-2 text-sm text-gray-500">Yükleniyor...</p>
        </div>
      ) : staff.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <svg
            className="mx-auto h-12 w-12 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">
            Çalışan bulunamadı
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Henüz çalışan eklenmemiş.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {staff.map((staffMember) => {
            const workingDays = getWorkingDays(staffMember.schedule || {})
            const servicesCount = staffMember.services?.length || 0

            return (
              <div
                key={staffMember.id}
                className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {staffMember.name}
                    </h3>
                    {staffMember.phone && (
                      <p className="text-sm text-gray-500 mt-1">
                        {staffMember.phone}
                      </p>
                    )}
                  </div>
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded ${
                      staffMember.is_active
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {staffMember.is_active ? 'Aktif' : 'Pasif'}
                  </span>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-600">
                    <svg
                      className="h-4 w-4 mr-2 text-gray-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                      />
                    </svg>
                    {servicesCount} hizmet
                  </div>
                  <div className="flex items-start text-gray-600">
                    <svg
                      className="h-4 w-4 mr-2 text-gray-400 mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <div>
                      <div className="font-medium">Çalışma Günleri:</div>
                      <div className="text-xs mt-1">
                        {workingDays.length > 0
                          ? workingDays.join(', ')
                          : 'Belirtilmemiş'}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-200 flex justify-end space-x-2">
                  <button
                    onClick={() => handleEdit(staffMember)}
                    className="text-sm text-indigo-600 hover:text-indigo-900 font-medium"
                  >
                    Düzenle
                  </button>
                  <button
                    onClick={() => handleDelete(staffMember.id)}
                    className="text-sm text-red-600 hover:text-red-900 font-medium"
                  >
                    Sil
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
