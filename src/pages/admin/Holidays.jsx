import AdminLayout from "../../layouts/AdminLayout"
import { useEffect, useState } from 'react'
import { api } from '../../utils/api'
import { useAuth } from '../../hooks/useAuth'
import { formatDate } from '../../utils/common'
import Header from '../../components/common/Header'
import Sidebar from '../../components/common/Sidebar'
import MobileMenu from '../../components/common/MobileMenu'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorMessage from '../../components/common/ErrorMessage'
import HolidayForm from '../../components/admin/HolidayForm'

export default function Holidays() {
  const { token } = useAuth()
  const [holidays, setHolidays] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [editingHoliday, setEditingHoliday] = useState(null)

  useEffect(() => {
    fetchHolidays()
  }, [])

  const fetchHolidays = async () => {
    try {
      setLoading(true)
      const data = await api.getHolidays(token)
      setHolidays(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (formData) => {
    try {
      if (editingHoliday) {
        await api.updateHoliday(editingHoliday.id, formData, token)
      } else {
        await api.createHoliday(formData, token)
      }
      setShowForm(false)
      setEditingHoliday(null)
      fetchHolidays()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleDelete = async (id) => {
    if (confirm('Are you sure?')) {
      try {
        await api.deleteHoliday(id, token)
        fetchHolidays()
      } catch (err) {
        setError(err.message)
      }
    }
  }

  if (loading) return <LoadingSpinner />

  return (
    // <div className="flex md:ml-64">
    //   <MobileMenu />
    //   <Sidebar />
    //   <div className="flex-1 w-full md:w-auto">
    //     <Header />
    <AdminLayout>
        <main className="p-4 md:p-6 pt-16 md:pt-6">
          {error && <ErrorMessage message={error} onClose={() => setError(null)} />}

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Annual Holidays</h1>
            <button
              onClick={() => {
                setEditingHoliday(null)
                setShowForm(!showForm)
              }}
              className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition"
            >
              {showForm ? 'Cancel' : 'Add Holiday'}
            </button>
          </div>

          {showForm && (
            <HolidayForm
              holiday={editingHoliday}
              onSubmit={handleSubmit}
              loading={loading}
            />
          )}

          <div className="bg-white rounded-lg shadow overflow-x-auto">
            <table className="w-full text-sm md:text-base">
             <thead className="bg-gray-50">
  <tr>
    <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Start Date</th>
    <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">End Date</th>
    <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reason</th>
    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
    <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
  </tr>
</thead>

              <tbody className="divide-y divide-gray-200">
  {holidays.map((holiday) => (
    <tr key={holiday.id}>
      <td className="px-4 md:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
        {formatDate(holiday.start_date )}
      </td>
      <td className="px-4 md:px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {formatDate(holiday.end_date)}
      </td>
      <td className="px-4 md:px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {holiday.reason}
      </td>
       {/* Toggle */}
     <td className="px-6 py-4">
  <label className="inline-flex items-center cursor-pointer">
    <input
      type="checkbox"
      checked={holiday.is_active}
      onChange={async () => {
        try {
          await api.updateHoliday(
            holiday.id,
            { is_active: !holiday.is_active },
            token
          )
          fetchHolidays()
        } catch (err) {
          setError(err.message)
        }
      }}
      className="sr-only peer"
    />
    <div className="w-11 h-6 bg-gray-300 rounded-full peer-checked:bg-green-500 relative transition">
      <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition peer-checked:translate-x-5"></div>
    </div>
  </label>
</td>

      <td className="px-4 md:px-6 py-4 whitespace-nowrap text-sm space-x-2">
        <button
          onClick={() => {
            setEditingHoliday(holiday)
            setShowForm(true)
          }}
          className="text-blue-600 hover:text-blue-900"
        >
          Edit
        </button>
        <button
          onClick={() => handleDelete(holiday.id)}
          className="text-red-600 hover:text-red-900"
        >
          Delete
        </button>
      </td>
    </tr>
  ))}
</tbody>

            </table>
          </div>
        </main>
     </AdminLayout>
  )
}
