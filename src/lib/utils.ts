// Utility functions for Turkish formatting

export function formatDateTurkish(dateString: string): string {
  const date = new Date(dateString)
  const days = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi']
  const months = [
    'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
    'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
  ]
  
  const day = date.getDate()
  const month = months[date.getMonth()]
  const year = date.getFullYear()
  const dayName = days[date.getDay()]
  
  return `${day} ${month} ${year}, ${dayName}`
}

export function formatTime(timeString: string): string {
  // timeString is in format "HH:MM:SS" or "HH:MM"
  const [hours, minutes] = timeString.split(':')
  return `${hours}:${minutes}`
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('tr-TR', {
    style: 'decimal',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount) + ' ₺'
}

export function getTodayDateString(): string {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'pending':
      return 'bg-yellow-100 text-yellow-800 border-yellow-300'
    case 'confirmed':
      return 'bg-green-100 text-green-800 border-green-300'
    case 'completed':
      return 'bg-gray-100 text-gray-800 border-gray-300'
    case 'cancelled':
      return 'bg-red-100 text-red-800 border-red-300'
    case 'no_show':
      return 'bg-orange-100 text-orange-800 border-orange-300'
    default:
      return 'bg-gray-100 text-gray-800 border-gray-300'
  }
}

export function getStatusLabel(status: string): string {
  switch (status) {
    case 'pending':
      return 'Beklemede'
    case 'confirmed':
      return 'Onaylandı'
    case 'completed':
      return 'Tamamlandı'
    case 'cancelled':
      return 'İptal Edildi'
    case 'no_show':
      return 'Gelmedi'
    default:
      return status
  }
}
