import { useState, useEffect } from 'react'

const DAYS = [
  { label: "Monday", value: 0 },
  { label: "Tuesday", value: 1 },
  { label: "Wednesday", value: 2 },
  { label: "Thursday", value: 3 },
  { label: "Friday", value: 4 },
  { label: "Saturday", value: 5 },
  { label: "Sunday", value: 6 },
];

export default function ScheduleForm({ schedule, barbers, onSubmit, onClose, loading }) {

  const [formData, setFormData] = useState({
    barber_id: "",
    day_of_week: 0,
    start_time: "09:00",
    end_time: "17:00",
    is_active: true,
  });

  // عند فتح الفورم بحالة edit
  useEffect(() => {
    if (schedule) {
      setFormData({
        barber_id: schedule.barber_id,
        day_of_week: schedule.day_of_week,
        start_time: schedule.start_time,
        end_time: schedule.end_time,
        is_active: schedule.is_active,
      });
    }
  }, [schedule]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      day_of_week: Number(formData.day_of_week),
    };

    try {
      await onSubmit(payload);
      if (onClose) onClose();
    } catch (err) {
      console.error(err);
    }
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

        {/* Day */}
        <div>
          <label className="block text-gray-700 font-semibold mb-2">Day of Week</label>
          <select
            name="day_of_week"
            value={formData.day_of_week}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            required
          >
            {DAYS.map(day => (
              <option key={day.value} value={day.value}>{day.label}</option>
            ))}
          </select>
        </div>

        {/* Start */}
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

        {/* End */}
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

        {/* Active */}
        <div className="flex items-center">
          <input
            type="checkbox"
            name="is_active"
            checked={formData.is_active}
            onChange={handleChange}
            className="w-4 h-4 text-blue-600 rounded"
          />
          <label className="ml-2 text-gray-700 font-semibold">Active</label>
        </div>

      </div>

      {/* Buttons */}
      <div className="flex gap-4 mt-6">
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded"
        >
          {loading ? 'Saving...' : 'Save'}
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
  );
}
