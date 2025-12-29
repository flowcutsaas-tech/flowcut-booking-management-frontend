function normalizeDate(dateString) {
  if (!dateString) return null

  // تحويل صيغة MySQL إلى ISO
  // "2025-11-28 12:45:00" → "2025-11-28T12:45:00"
  return dateString.replace(" ", "T")
}

export function formatDate(dateString) {
  const normalized = normalizeDate(dateString)
  if (!normalized) return "—"

  const date = new Date(normalized)
  if (isNaN(date)) return "Invalid Date"

  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function formatTime(dateString) {
  const normalized = normalizeDate(dateString)
  if (!normalized) return "—"

  const date = new Date(normalized)
  if (isNaN(date)) return "Invalid Date"

  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function formatDateTime(dateString) {
  const normalized = normalizeDate(dateString)
  // console.log("formatDateTime",normalized)
  if (!normalized) return "—"

  return `${formatDate(normalized)} ${formatTime(normalized)}`
}



export function getStatusColor(status) {
  const colors = {
    temporary: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
    no_show: 'bg-orange-100 text-orange-800',
  }
  return colors[status] || 'bg-gray-100 text-gray-800'
}

export function getStatusLabel(status) {
  const labels = {
    temporary: 'Temporary',
    confirmed: 'Confirmed',
    completed: 'Completed',
    cancelled: 'Cancelled',
    no_show: 'No Show',
  }
  return labels[status] || status
}
