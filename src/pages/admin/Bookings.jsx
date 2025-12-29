import AdminLayout from "../../layouts/AdminLayout"
import { useEffect, useState } from 'react'
import { api } from '../../utils/api'
import { useAuth } from '../../hooks/useAuth'
import Header from '../../components/common/Header'
import Sidebar from '../../components/common/Sidebar'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorMessage from '../../components/common/ErrorMessage'
import BookingCard from '../../components/admin/BookingCard'

export default function Bookings() {
  const { token } = useAuth()

  const [bookings, setBookings] = useState([])
  const [barbers, setBarbers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [activeTab, setActiveTab] = useState("today")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedBarber, setSelectedBarber] = useState("all")
  const [selectedDay, setSelectedDay] = useState("all")
  const [weekFilter, setWeekFilter] = useState("all")
  const [fromDate, setFromDate] = useState("")
  const [toDate, setToDate] = useState("")

  const tabs = [
    { key: "today", label: "Today" },
    { key: "upcoming", label: "Upcoming" },
    { key: "past", label: "Past" },
  ]

  // FIX: Move fetchBarbers to top-level
  const fetchBarbers = async () => {
    try {
      const data = await api.getBarbers(token)
      setBarbers(data)
    } catch (err) {
      console.error("Failed to load barbers:", err)
    }
  }

  const fetchBookings = async () => {
    try {
      setLoading(true)
      const data = await api.getBookings(token)
      setBookings(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBookings()
    fetchBarbers()
  }, [])

  const handleStatusChange = async (bookingId, newStatus) => {
    if (!confirm(`Are you sure you want to mark this booking as "${newStatus}"?`)) return

    try {
      await api.updateBooking(bookingId, { status: newStatus }, token)
      fetchBookings()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleDelete = async (bookingId) => {
    if (!confirm("Are you sure?")) return

    try {
      await api.deleteBooking(bookingId, token)
      fetchBookings()
    } catch (err) {
      setError(err.message)
    }
  }

  // FILTER FUNCTIONS
  const filterByTab = (list) => {
    const now = new Date()
    const today = now.toISOString().split("T")[0]

    return list.filter(b => {
      const d = new Date(b.appointment_date)
      const dStr = b.appointment_date.split("T")[0]

      if (activeTab === "today") return dStr === today
      if (activeTab === "upcoming") return d > now
      if (activeTab === "past") return d < now
      return true
    })
  }

  const filterByStatus = (list) =>
    statusFilter === "all" ? list : list.filter(b => b.status === statusFilter)

  const filterByBarber = (list) =>
    selectedBarber === "all" ? list : list.filter(b => b.barber_id == selectedBarber)

  const filterByDay = (list) =>
    selectedDay === "all" ? list : list.filter(
      b => new Date(b.appointment_date).getDay() == selectedDay
    )

  const filterByDateRange = (list) =>
    list.filter(b => {
      const d = new Date(b.appointment_date)
      if (fromDate && d < new Date(fromDate)) return false
      if (toDate && d > new Date(toDate)) return false
      return true
    })

  const filterByWeek = (list) => {
    if (weekFilter === "all") return list

    const now = new Date()
    const thisWeekStart = new Date(now.setDate(now.getDate() - now.getDay()))
    const nextWeekStart = new Date(thisWeekStart)
    nextWeekStart.setDate(nextWeekStart.getDate() + 7)

    return list.filter(b => {
      const d = new Date(b.appointment_date)
      if (weekFilter === "this") return d >= thisWeekStart && d < nextWeekStart

      if (weekFilter === "next") {
        const nextWeekEnd = new Date(nextWeekStart)
        nextWeekEnd.setDate(nextWeekEnd.getDate() + 7)
        return d >= nextWeekStart && d < nextWeekEnd
      }

      return true
    })
  }

  let filtered = bookings
  filtered = filterByTab(filtered)
  filtered = filterByStatus(filtered)
  filtered = filterByBarber(filtered)
  filtered = filterByDay(filtered)
  filtered = filterByWeek(filtered)
  filtered = filterByDateRange(filtered)

  if (loading) return <LoadingSpinner />

  return (
    // <div className="flex pt-16 md:ml-64">

    //   <Sidebar />
    //   <div className="flex-1">
    //     <Header />
<AdminLayout>
        <main className="p-6">

          {error && <ErrorMessage message={error} onClose={() => setError(null)} />}

          <h1 className="text-3xl font-bold text-gray-900 mb-6">Bookings</h1>

          {/* TABS */}
          <div className="flex gap-3 mb-6">
            {tabs.map(t => (
              <button
                key={t.key}
                onClick={() => setActiveTab(t.key)}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  activeTab === t.key
                    ? "bg-blue-600 text-white shadow"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* FILTERS */}
          <div className="bg-white p-4 rounded-lg shadow mb-6 grid grid-cols-1 md:grid-cols-6 gap-4">

            {/* Barber */}
            <select
              value={selectedBarber}
              onChange={(e) => setSelectedBarber(e.target.value)}
              className="px-3 py-2 border rounded"
            >
              <option value="all">All Barbers</option>
              {barbers.map(b => (
                <option key={b.id} value={b.id}>{b.name}</option>
              ))}
            </select>

            {/* Status */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border rounded"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="completed">Completed</option>
              <option value="no_show">No Show</option>
              <option value="canceled">Canceled</option>
            </select>

            {/* Day */}
            <select
              value={selectedDay}
              onChange={(e) => setSelectedDay(e.target.value)}
              className="px-3 py-2 border rounded"
            >
              <option value="all">All Days</option>
              <option value="0">Sunday</option>
              <option value="1">Monday</option>
              <option value="2">Tuesday</option>
              <option value="3">Wednesday</option>
              <option value="4">Thursday</option>
              <option value="5">Friday</option>
              <option value="6">Saturday</option>
            </select>

            {/* Week */}
            <select
              value={weekFilter}
              onChange={(e) => setWeekFilter(e.target.value)}
              className="px-3 py-2 border rounded"
            >
              <option value="all">Any Week</option>
              <option value="this">This Week</option>
              <option value="next">Next Week</option>
            </select>

            {/* From Date */}
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="px-3 py-2 border rounded"
            />

            {/* To Date */}
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="px-3 py-2 border rounded"
            />
          </div>

          {/* RESULTS */}
          {filtered.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <p className="text-gray-500 text-lg">No bookings found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filtered.map((booking) => (
                <BookingCard
                  key={booking.id}
                  booking={booking}
                  onStatusChange={handleStatusChange}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </main>
     </AdminLayout>
  )
}
