import { useState } from 'react'

export default function TimeOffForm({ timeOff, barbers, onSubmit, loading }) {
  // const [formData, setFormData] = useState(timeOff || {
  //   barberId: '',
  //   startDate: '',
  //   endDate: '',
  //   reason: '',
  //   status: 'pending',
  // })
const [formData, setFormData] = useState({
  barberId: timeOff?.barberId || '',
  startDate: timeOff?.startDate || '',
  endDate: timeOff?.endDate || '',
  reason: timeOff?.reason || '',
})
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    // console.log("FORM DATA:", formData)

    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-gray-700 font-semibold mb-2">Barber</label>
          <select
  name="barberId"
  value={formData.barberId}
  onChange={(e) =>
    setFormData(prev => ({ ...prev, barberId: Number(e.target.value) }))
  }
  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
  required
>
  <option value="">Select Barber</option>
  {barbers.map(barber => (
    <option key={barber.id} value={barber.id}>{barber.name}</option>
  ))}
</select>
        </div>
        <div>
          <label className="block text-gray-700 font-semibold mb-2">Start Date</label>
          <input
            type="date"
            name="startDate"
            value={formData.startDate}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2">End Date</label>
          <input
            type="date"
            name="endDate"
            value={formData.endDate}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-gray-700 font-semibold mb-2">Reason</label>
          <textarea
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            rows="3"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-6 w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded transition disabled:opacity-50"
      >
        {loading ? 'Saving...' : 'Save Time Off'}
      </button>
    </form>
  )
}
