import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
// import axios from 'axios'
import api from '../lib/api'

export default function BarberApp() {
  const [barber, setBarber] = useState(null)
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('token')
    const barberData = localStorage.getItem('barber')

    if (!token || !barberData) {
      navigate('/')
      return
    }

    setBarber(JSON.parse(barberData))
    fetchBookings(token)
  }, [])

  const fetchBookings = async (token) => {
    try {
      const response = await api.get('/barber/bookings', {
        headers: { Authorization: `Bearer ${token}` }
      })
      setBookings(response.data)
    } catch (error) {
      console.error('Error fetching bookings:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('barber')
    navigate('/')
  }

  const updateBookingStatus = async (bookingId, status) => {
    try {
      const token = localStorage.getItem('token')
      await axios.put(`/api/bookings/${bookingId}`, { status }, {
        headers: { Authorization: `Bearer ${token}` }
      })
      fetchBookings(token)
    } catch (error) {
      console.error('Error updating booking:', error)
    }
  }

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-4xl mx-auto px-4 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Bookings</h1>
            <p className="text-gray-600 mt-1">Welcome, {barber?.name}</p>
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {bookings.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <p className="text-gray-500 text-lg">No bookings yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <div key={booking.id} className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{booking.customerName}</h3>
                    <p className="text-gray-600 text-sm">Booking Code: {booking.bookingCode}</p>
                  </div>
                  <span className={`px-3 py-1 text-sm font-semibold rounded-full ${
                    booking.status === 'completed' ? 'bg-green-100 text-green-800' :
                    booking.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                    booking.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {booking.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-gray-600 text-sm">Service</p>
                    <p className="text-gray-900 font-medium">{booking.service?.name}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Phone</p>
                    <p className="text-gray-900 font-medium">{booking.customerPhone}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Date & Time</p>
                    <p className="text-gray-900 font-medium">
                      {new Date(booking.appointmentDate).toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Duration</p>
                    <p className="text-gray-900 font-medium">{booking.service?.durationMinutes} minutes</p>
                  </div>
                </div>

                {booking.notes && (
                  <div className="mb-4">
                    <p className="text-gray-600 text-sm">Notes</p>
                    <p className="text-gray-900">{booking.notes}</p>
                  </div>
                )}

                <div className="flex gap-2">
                  {booking.status === 'confirmed' && (
                    <>
                      <button
                        onClick={() => updateBookingStatus(booking.id, 'completed')}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
                      >
                        Mark as Completed
                      </button>
                      <button
                        onClick={() => updateBookingStatus(booking.id, 'no_show')}
                        className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded"
                      >
                        No Show
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
