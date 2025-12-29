import AdminLayout from "../../layouts/AdminLayout"
import { useEffect, useState } from 'react'
import { api } from '../../utils/api'
import { useAuth } from '../../hooks/useAuth'
import { formatDate, getStatusColor } from '../../utils/common'
import Header from '../../components/common/Header'
import Sidebar from '../../components/common/Sidebar'
import MobileMenu from '../../components/common/MobileMenu'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorMessage from '../../components/common/ErrorMessage'
import TimeOffForm from '../../components/admin/TimeOffForm'

export default function TimeOff() {
  const { token } = useAuth()
  const [timeOffs, setTimeOffs] = useState([])
  const [barbers, setBarbers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [editingTimeOff, setEditingTimeOff] = useState(null)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      const [timeOffsData, barbersData] = await Promise.all([
        api.getTimeOffs(token),
        api.getBarbers(token),
      ])
      setTimeOffs(timeOffsData)
      setBarbers(barbersData)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (formData) => {
    try {
      if (editingTimeOff) {
        await api.updateTimeOff(editingTimeOff.id, formData, token)
      } else {
        await api.createTimeOff(formData, token)
      }
      setShowForm(false)
      setEditingTimeOff(null)
      fetchData()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleDelete = async (id) => {
    if (confirm('Are you sure?')) {
      try {
        await api.deleteTimeOff(id, token)
        fetchData()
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
            <h1 className="text-3xl font-bold text-gray-900">Time Off Requests</h1>
            <button
              onClick={() => {
                setEditingTimeOff(null)
                setShowForm(!showForm)
              }}
              className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition"
            >
              {showForm ? 'Cancel' : 'Add Time Off'}
            </button>
          </div>

          {showForm && (
            <TimeOffForm
              timeOff={editingTimeOff}
              barbers={barbers}
              onSubmit={handleSubmit}
              loading={loading}
            />
          )}

          <div className="bg-white rounded-lg shadow overflow-x-auto">
            <table className="w-full text-sm md:text-base">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Barber</th>
                  <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">From</th>
                  <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">To</th>
                  <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reason</th>
                  <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {timeOffs.map((timeOff) => (
                  <tr key={timeOff.id}>
                    <td className="px-4 md:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {timeOff.barber?.name}
                    </td>
                    <td className="px-4 md:px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(timeOff.start_date)}
                    </td>
                    <td className="px-4 md:px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(timeOff.end_date )}
                    </td>
                    <td className="px-4 md:px-6 py-4 text-sm text-gray-500">{timeOff.reason}</td>
          
                    <td className="px-4 md:px-6 py-4 whitespace-nowrap text-sm space-x-2">
                      <button
                        onClick={() => {
                          setEditingTimeOff(timeOff)
                          setShowForm(true)
                        }}
                        className="text-blue-600 hover:text-blue-900"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(timeOff.id)}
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
