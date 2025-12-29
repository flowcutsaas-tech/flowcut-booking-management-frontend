import AdminLayout from "../../layouts/AdminLayout"
import { useEffect, useState } from 'react'
import { api } from '../../utils/api'
import { useAuth } from '../../hooks/useAuth'
import Header from '../../components/common/Header'
import Sidebar from '../../components/common/Sidebar'
import MobileMenu from '../../components/common/MobileMenu'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorMessage from '../../components/common/ErrorMessage'
import BreakForm from '../../components/admin/BreakForm'

export default function Breaks() {
  const { token } = useAuth()
  const [breaks, setBreaks] = useState([])
  const [barbers, setBarbers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [editingBreak, setEditingBreak] = useState(null)

  const daysMap = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
  ]

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      const [breaksData, barbersData] = await Promise.all([
        api.getBreaks(token),
        api.getBarbers(token),
      ])
      setBreaks(breaksData)
      setBarbers(barbersData)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (formData) => {
    try {
      setError(null); // هنا الصحيح
      if (editingBreak) {
        await api.updateBreak(editingBreak.id, formData, token)
      } else {
        await api.createBreak(formData, token)
      }

      setShowForm(false)
      setEditingBreak(null)
      fetchData()

    } catch (err) {
      setError(err.message)
    }
  }

  const handleDelete = async (id) => {
    if (confirm("Are you sure?")) {
      try {
        await api.deleteBreak(id, token)
        fetchData()
      } catch (err) {
        setError(err.message)
      }
    }
  }

  if (loading) return <LoadingSpinner />

  const groupedBreaks = barbers.map(barber => ({
    barber,
    breaks: breaks.filter(b => b.barber_id === barber.id)
  }))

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
            <h1 className="text-3xl font-bold text-gray-900">Barber Breaks</h1>

            {/* <button
              onClick={() => {
                setEditingBreak(null)
                setShowForm(!showForm)
              }}
              className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition"
            >
              {showForm ? "Cancel" : "Add Break"}
            </button> */}
          </div>

          {showForm && (
            <BreakForm
              breakItem={editingBreak}
              barbers={barbers}
              onSubmit={handleSubmit}
              onClose={() => {
                setEditingBreak(null)
                setShowForm(false)
              }}
              loading={loading}
            />
          )}

          {groupedBreaks.map(group => (
            <div key={group.barber.id} className="bg-white rounded-lg shadow mb-8 overflow-x-auto">

              <div className="px-6 py-4 bg-gray-100 font-bold text-xl text-gray-800 border-b">
                {group.barber.name}
              </div>

              <table className="w-full text-sm md:text-base">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reason</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Day</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Start Time</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">End Time</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Edited By</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-200">

                  {group.breaks.length === 0 ? (
                    <tr>
                      <td className="px-6 py-4 text-gray-500 italic" colSpan="7">
                        No breaks for this barber.
                      </td>
                    </tr>
                  ) : (
                    group.breaks.map(breakItem => (
                      <tr key={breakItem.id}>
                        
                        <td className="px-6 py-4 text-gray-700">{breakItem.reason || "-"}</td>

                        <td className="px-6 py-4">
                          {breakItem.day_of_week !== null
                            ? daysMap[breakItem.day_of_week]
                            : "-"}
                        </td>

                        <td className="px-6 py-4 text-gray-700">{breakItem.start_time}</td>
                        <td className="px-6 py-4 text-gray-700">{breakItem.end_time}</td>

                        {/* Toggle */}
                        <td className="px-6 py-4">
                          <label className="inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={breakItem.is_active}
                              onChange={async () => {
                                await api.toggleBreak(breakItem.id, token)
                                fetchData()
                              }}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:bg-green-500 relative transition">
                              <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition peer-checked:translate-x-5"></div>
                            </div>
                          </label>
                        </td>

                        <td className="px-6 py-4 space-x-2">
                          <button
                            onClick={() => {
                              setEditingBreak(breakItem)
                              setShowForm(true)
                            }}
                            className="text-blue-600 hover:text-blue-900"
                          >
                            Edit
                          </button>

                          {/* <button
                            onClick={() => handleDelete(breakItem.id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            Delete
                          </button> */}
                        </td>

                        <td className="px-6 py-4">
                          {
                            barbers.find(b => b.id === breakItem.updated_by_admin)?.name
                            || "-"
                          }
                        </td>

                      </tr>
                    ))
                  )}

                </tbody>
              </table>
            </div>
          ))}

        </main>

     </AdminLayout>
  )
}
