import { useEffect, useState } from 'react'
import { api } from '../../utils/api'
import { useAuth } from '../../hooks/useAuth'
import Header from '../../components/common/Header'
import Sidebar from '../../components/common/Sidebar'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorMessage from '../../components/common/ErrorMessage'
import BookingCardBarber  from '../../components/barber/BookingCard'

export default function BarberHome() {
  const { token } = useAuth()
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchBookings()
  }, [])

  const fetchBookings = async () => {
    try {
      setLoading(true)
      const data = await api.getMyBookings(token)
      setBookings(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleStatusChange = async (bookingId, newStatus) => {
    try {
      await api.updateBooking(bookingId, { status: newStatus }, token)
      fetchBookings()
    } catch (err) {
      setError(err.message)
    }
  }

  if (loading) return <LoadingSpinner />

  return (
    <div className="flex md:ml-64">
      <Sidebar />
      <div className="flex-1">
        <Header />
        <main className="p-6">
          {error && <ErrorMessage message={error} onClose={() => setError(null)} />}

          <h1 className="text-3xl font-bold text-gray-900 mb-6">My Bookings</h1>

          {bookings.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <p className="text-gray-500 text-lg">No bookings yet</p>
            </div>
          ) : (
            <div>
              {bookings.map((booking) => (
                <BookingCardBarber 
                  key={booking.id}
                  booking={booking}
                  onStatusChange={handleStatusChange}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
