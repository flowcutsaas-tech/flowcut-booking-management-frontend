import AdminLayout from "../../layouts/AdminLayout"
import { useEffect, useState } from 'react'
import { api } from '../../utils/api'
import { useAuth } from '../../hooks/useAuth'
import Header from '../../components/common/Header'
import Sidebar from '../../components/common/Sidebar'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorMessage from '../../components/common/ErrorMessage'
import ServiceForm from '../../components/admin/ServiceForm'

export default function Services() {
  const { token } = useAuth()
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [editingService, setEditingService] = useState(null)

  useEffect(() => {
    fetchServices()
  }, [])

  const fetchServices = async () => {
    try {
      setLoading(true)
      const data = await api.getServices(token)
      setServices(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (formData) => {
    try {
      if (editingService) {
        await api.updateService(editingService.id, formData, token)
      } else {
        await api.createService(formData, token)
      }
      setShowForm(false)
      setEditingService(null)
      fetchServices()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleDelete = async (id) => {
    if (confirm('Are you sure?')) {
      try {
        await api.deleteService(id, token)
        fetchServices()
      } catch (err) {
        setError(err.message)
      }
    }
  }

  if (loading) return <LoadingSpinner />

  return (
    // <div className="flex md:ml-64">
    //   <Sidebar />
    //   <div className="flex-1">
    <AdminLayout>
        {/* <Header /> */}
        <main className="p-6">
          {error && <ErrorMessage message={error} onClose={() => setError(null)} />}

          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Services</h1>
            <button
              onClick={() => {
                setEditingService(null)
                setShowForm(!showForm)
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition"
            >
              {showForm ? 'Cancel' : 'Add Service'}
            </button>
          </div>

          {showForm && (
            <ServiceForm
              service={editingService}
              onSubmit={handleSubmit}
              loading={loading}
            />
          )}

          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>

                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Duration</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Updated</th>

                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {services.map((service) => (
                  <tr key={service.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{service.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
  {service.description || "—"}
</td>

                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{service.duration_minutes} min</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{service.price_amount} {service.price_currency}</td>
                   
                                   {/* ACTIVE TOGGLE */}
        <td className="px-6 py-4 whitespace-nowrap">
          <label className="inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={!!service.is_active}
              onChange={async () => {
                await api.updateService(service.id, {
                  ...service,
                  is_active: service.is_active ? 0 : 1
                }, token)
                fetchServices()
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
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
  {new Date(service.updated_at).toLocaleString('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })}
</td>

                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <button
                        onClick={() => {
                          setEditingService(service)
                          setShowForm(true)
                        }}
                        className="text-blue-600 hover:text-blue-900 mr-4"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(service.id)}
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
