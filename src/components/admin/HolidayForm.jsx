import { useState, useEffect } from 'react'

export default function HolidayForm({ holiday, onSubmit, loading }) {
  const [formData, setFormData] = useState({
    start_date: '',
    end_date: '',
    reason: '',
  })

  const [localError, setLocalError] = useState('')

  const toDate = (value) => value ? value.split('T')[0] : ''

  useEffect(() => {
    if (holiday) {
      setFormData({
        start_date: toDate(holiday.start_date),
        end_date: toDate(holiday.end_date),
        reason: holiday.reason || '',
      })
    } else {
      setFormData({
        start_date: '',
        end_date: '',
        reason: '',
      })
    }
    setLocalError('')
  }, [holiday])

  const validateDates = (start, end) => {
    if (start && end && start > end) return "Start date cannot be after end date"
    return ""
  }

  const handleChange = (e) => {
    const { name, value } = e.target

    const updated = { ...formData, [name]: value }

    const error = validateDates(updated.start_date, updated.end_date)
    setLocalError(error)

    setFormData(updated)
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (localError) return

    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        <div>
          <label className="block text-gray-700 font-semibold mb-2">Start Date</label>
          <input
            type="date"
            name="start_date"
            value={formData.start_date}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2">End Date</label>
          <input
            type="date"
            name="end_date"
            value={formData.end_date}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-gray-700 font-semibold mb-2">Reason</label>
          <textarea
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            rows="3"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          />
        </div>

      </div>

      {localError && (
        <p className="text-red-600 font-semibold mt-3">{localError}</p>
      )}

      <button
        type="submit"
        disabled={loading || localError}
        className="mt-6 w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded transition disabled:opacity-50"
      >
        {loading ? 'Saving...' : 'Save Holiday'}
      </button>
    </form>
  )
}
