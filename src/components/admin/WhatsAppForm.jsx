import { useState } from 'react'

export default function WhatsAppForm({ message, onSubmit, loading }) {
  const [formData, setFormData] = useState(message || {
    messageType: 'booking_confirmation',
    messageContent: '',
    isActive: true,
  })

  const messageTypes = [
    { value: 'booking_confirmation', label: 'Booking Confirmation' },
    { value: 'booking_reminder', label: 'Booking Reminder' },
    { value: 'booking_cancellation', label: 'Booking Cancellation' },
    { value: 'booking_rescheduling', label: 'Booking Rescheduling' },
    { value: 'custom', label: 'Custom Message' },
  ]

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6">
      <div className="grid grid-cols-1 gap-4">
        <div>
          <label className="block text-gray-700 font-semibold mb-2">Message Type</label>
          <select
            name="messageType"
            value={formData.messageType}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            {messageTypes.map(type => (
              <option key={type.value} value={type.value}>{type.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2">Message Content</label>
          <textarea
            name="messageContent"
            value={formData.messageContent}
            onChange={handleChange}
            rows="6"
            placeholder="Enter the WhatsApp message template. Use {customerName}, {barbershopName}, {appointmentDate}, {serviceName}, {barberName} as placeholders."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
            required
          />
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-800 font-semibold mb-2">Available Placeholders:</p>
          <div className="grid grid-cols-2 gap-2 text-xs text-blue-700">
            <div>{'{customerName}'} - Customer name</div>
            <div>{'{barbershopName}'} - Shop name</div>
            <div>{'{appointmentDate}'} - Appointment date</div>
            <div>{'{serviceName}'} - Service name</div>
            <div>{'{barberName}'} - Barber name</div>
          </div>
        </div>

        <div className="flex items-center">
          <input
            type="checkbox"
            name="isActive"
            checked={formData.isActive}
            onChange={handleChange}
            className="w-4 h-4 text-blue-600 rounded"
          />
          <label className="ml-2 text-gray-700 font-semibold">Active</label>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-6 w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded transition disabled:opacity-50"
      >
        {loading ? 'Saving...' : 'Save Message'}
      </button>
    </form>
  )
}
