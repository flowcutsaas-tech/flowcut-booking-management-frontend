import AdminLayout from "../../layouts/AdminLayout"
import { useEffect, useState } from 'react'
import { api } from '../../utils/api'
import { useAuth } from '../../hooks/useAuth'
import Header from '../../components/common/Header'
import Sidebar from '../../components/common/Sidebar'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorMessage from '../../components/common/ErrorMessage'
import BarberForm from '../../components/admin/BarberForm'
import { formatDateTime } from '../../utils/common'

export default function Barbers() {
  const { token } = useAuth()
  const [barbers, setBarbers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [editingBarber, setEditingBarber] = useState(null)

  useEffect(() => {
    fetchBarbers()
  }, [])

  const fetchBarbers = async () => {
    try {
      setLoading(true)
      const data = await api.getBarbers(token)
      setBarbers(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (formData) => {
    setError(null)

    try {
      if (editingBarber) {
        await api.updateBarber(editingBarber.id, formData, token)
      } else {
        await api.createBarber(formData, token)
      }

      setShowForm(false)
      setEditingBarber(null)
      fetchBarbers()

    } catch (err) {
      setError(err.message)
    }
  }

  const handleDelete = async (id) => {
    if (confirm('Are you sure?')) {
      try {
        await api.deleteBarber(id, token)
        fetchBarbers()
      } catch (err) {
        setError(err.message)
      }
    }
  }

  if (loading) return <LoadingSpinner />

  return (
    <AdminLayout>
        {/* <Header /> */}
        <main className="p-6">
          {error && <ErrorMessage message={error} onClose={() => setError(null)} />}

          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Barbers</h1>
            <button
              onClick={() => {
                setEditingBarber(null)
                setShowForm(!showForm)
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition"
            >
              {showForm ? 'Cancel' : 'Add Barber'}
            </button>
          </div>

          {showForm && (
            <BarberForm
              barber={editingBarber}
              onSubmit={handleSubmit}
              loading={loading}
            />
          )}

          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Photo</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Phone</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Telegram</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Active</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Updated At</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200">
                {barbers.map((barber) => (
                  <tr key={barber.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {barber.name}
                    </td>

                    {/* PHOTO */}
                    <td className="px-6 py-4">
                      <img
                        src={barber.photo_url || "/no-image.png"}
                        className="w-10 h-10 rounded-full"
                      />
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{barber.email}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{barber.phone}</td>

                    {/* TELEGRAM */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {barber.telegram_chat_id || "—"}
                    </td>

                    {/* ROLE */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {barber.role}
                    </td>

                                   {/* ACTIVE TOGGLE */}
        <td className="px-6 py-4 whitespace-nowrap">
          <label className="inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={!!barber.is_active}
              onChange={async () => {
                await api.updateBarber(barber.id, {
                  ...barber,
                  is_active: barber.is_active ? 0 : 1
                }, token)
                fetchBarbers()
              }}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer
              peer-checked:bg-green-500 relative transition">
              <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition 
                peer-checked:translate-x-5"></div>
            </div>
          </label>
        </td>

                    {/* CREATED AT */}
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {formatDateTime(barber.updated_at)}

                    </td>

                    {/* ACTIONS */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <button
                        onClick={() => {
                          setEditingBarber(barber)
                          setShowForm(true)
                        }}
                        className="text-blue-600 hover:text-blue-900 mr-4"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(barber.id)}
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
