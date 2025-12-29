import AdminLayout from "../../layouts/AdminLayout"
import { useEffect, useState } from 'react'
import { api } from '../../utils/api'
import { useAuth } from '../../hooks/useAuth'
import Header from '../../components/common/Header'
import Sidebar from '../../components/common/Sidebar'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorMessage from '../../components/common/ErrorMessage'

export default function AdminHome() {
  const { token } = useAuth()
  const [stats, setStats] = useState({ barbers: 0, services: 0, bookings: 0 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      setLoading(true)
      const [barbers, services, bookings] = await Promise.all([
        api.getBarbers(token),
        api.getServices(token),
        api.getBookings(token),
      ])

      setStats({
        barbers: barbers.length,
        services: services.length,
        bookings: bookings.length,
      })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <LoadingSpinner />

  return (
    <AdminLayout>
      {error && <ErrorMessage message={error} onClose={() => setError(null)} />}

      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-gray-500 text-sm font-medium">Total Barbers</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">{stats.barbers}</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-gray-500 text-sm font-medium">Total Services</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">{stats.services}</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-gray-500 text-sm font-medium">Total Bookings</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">{stats.bookings}</p>
        </div>
      </div>
    </AdminLayout>
  )
}