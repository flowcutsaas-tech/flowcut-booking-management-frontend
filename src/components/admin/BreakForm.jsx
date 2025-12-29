import { useState, useEffect } from 'react'

export default function BreakForm({ breakItem, barbers, onSubmit, onClose, loading }) {
  const [formData, setFormData] = useState({
    barber_id: "",
    start_time: "",
    end_time: "",
    reason: "",
    is_active: true,
  })

  // عند التعديل
  useEffect(() => {
    if (breakItem) {
       const fixTime = (t) => t ? t.slice(0,5) : ""; // يأخذ HH:MM فقط
      setFormData({
        barber_id: breakItem.barber_id || "",
        start_time: fixTime(breakItem.start_time),
      end_time: fixTime(breakItem.end_time),
        reason: breakItem.reason || "",
        is_active: breakItem.is_active ? true : false,
      })
    }
  }, [breakItem])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }))
  }

  const handleSubmit = (e) => {
  e.preventDefault();

  // Client-side validation
  if (!formData.start_time || !formData.end_time) {
    alert("Please select both start and end time.");
    return;
  }

  if (formData.start_time >= formData.end_time) {
    alert("End time must be after start time.");
    return;
  }

  onSubmit(formData);  // send data to parent
};


  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* Barber */}
        <div>
          <label className="block text-gray-700 font-semibold mb-2">Barber</label>
          <select
            name="barber_id"
            value={formData.barber_id}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            required
          >
            <option value="">Select Barber</option>
            {barbers.map(barber => (
              <option key={barber.id} value={barber.id}>{barber.name}</option>
            ))}
          </select>
        </div>

        {/* Reason */}
        <div>
          <label className="block text-gray-700 font-semibold mb-2">Reason</label>
          <input
            type="text"
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            placeholder="Lunch, Prayer, Cleaning..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          />
        </div>

        {/* Start Time */}
        <div>
          <label className="block text-gray-700 font-semibold mb-2">Start Time</label>
          <input
            type="time"
            name="start_time"
            value={formData.start_time}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            required
          />
        </div>

        {/* End Time */}
        <div>
          <label className="block text-gray-700 font-semibold mb-2">End Time</label>
          <input
            type="time"
            name="end_time"
            value={formData.end_time}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            required
          />
        </div>

        {/* Active Toggle */}
        <div className="flex items-center mt-2">
          <input
            type="checkbox"
            name="is_active"
            checked={formData.is_active}
            onChange={handleChange}
            className="h-5 w-5 text-blue-600"
          />
          <label className="ml-2 text-gray-700 font-semibold">Active Break</label>
        </div>

      </div>

      {/* Buttons */}
      <div className="flex gap-4 mt-6">
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded"
        >
          {loading ? "Saving..." : "Save"}
        </button>

        <button
          type="button"
          onClick={onClose}
          className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-6 rounded"
        >
          Close
        </button>
      </div>

    </form>
  )
}
