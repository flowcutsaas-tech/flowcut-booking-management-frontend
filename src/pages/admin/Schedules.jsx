import AdminLayout from "../../layouts/AdminLayout"
import { useEffect, useState } from 'react'
import { api } from '../../utils/api'
import { useAuth } from '../../hooks/useAuth'
import Header from '../../components/common/Header'
import Sidebar from '../../components/common/Sidebar'
import MobileMenu from '../../components/common/MobileMenu'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorMessage from '../../components/common/ErrorMessage'
import ScheduleForm from '../../components/admin/ScheduleForm'

export default function Schedules() {
  const { token } = useAuth()
  const [schedules, setSchedules] = useState([])
  const [barbers, setBarbers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [editingSchedule, setEditingSchedule] = useState(null)
const [selectedBarber, setSelectedBarber] = useState("all")

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      const [schedulesData, barbersData] = await Promise.all([
        api.getSchedules(token),
        api.getBarbers(token),
      ])
      setSchedules(schedulesData)
      setBarbers(barbersData)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (formData) => {
    try {
      if (editingSchedule) {
        await api.updateSchedule(editingSchedule.id, formData, token)
      } else {
        await api.createSchedule(formData, token)
      }
      setShowForm(false)
      setEditingSchedule(null)
      fetchData()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleDelete = async (id) => {
    if (confirm('Are you sure?')) {
      try {
        await api.deleteSchedule(id, token)
        fetchData()
      } catch (err) {
        setError(err.message)
      }
    }
  }

  if (loading) return <LoadingSpinner />
const DAY_NAMES = {
  0: "Monday",
  1: "Tuesday",
  2: "Wednesday",
  3: "Thursday",
  4: "Friday",
  5: "Saturday",
  6: "Sunday",
}

  return (
    <AdminLayout>
      
      {error && <ErrorMessage message={error} onClose={() => setError(null)} />}

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Barber Schedules</h1>

        <div className="flex items-center gap-3">
          <select
            className="border border-gray-300 rounded-lg px-3 py-2 text-gray-700"
            value={selectedBarber}
            onChange={(e) => setSelectedBarber(e.target.value)}
          >
            <option value="all">All Barbers</option>
            {barbers.map(b => (
              <option key={b.id} value={b.id}>{b.name}</option>
            ))}
          </select>
        </div>
      </div>

      {showForm && (
        <ScheduleForm
          schedule={editingSchedule}
          barbers={barbers}
          onSubmit={handleSubmit}
          loading={loading}
          onClose={() => setShowForm(false)}
        />
      )}

      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="w-full text-sm md:text-base">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Barber</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Day</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Start</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">End</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {schedules
              .filter(s => selectedBarber === "all" ? true : s.barber_id == selectedBarber)
              .map((schedule) => (

                <tr key={schedule.id}>
                  <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                    {schedule.barber?.name}
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                    {DAY_NAMES[schedule.day_of_week]}
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">{schedule.start_time}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">{schedule.end_time}</td>

                  {/* Toggle active */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <label className="inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={!!schedule.is_active}
                        onChange={async () => {
                          await api.updateSchedule(schedule.id, {
                            is_active: schedule.is_active ? 0 : 1
                          }, token)
                          fetchData()
                        }}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-green-500 relative transition">
                        <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition peer-checked:translate-x-5"></div>
                      </div>
                    </label>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap space-x-2">
                    <button
                      onClick={() => {
                        setEditingSchedule(schedule)
                        setShowForm(true)
                      }}
                      className="text-blue-600 hover:text-blue-900"
                    >
                      Edit
                    </button>
                  </td>

                </tr>
              ))}
          </tbody>
        </table>
      </div>

    </AdminLayout>
  )
}