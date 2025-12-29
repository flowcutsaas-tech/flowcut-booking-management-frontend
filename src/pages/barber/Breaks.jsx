import { useEffect, useState } from 'react'
import { api } from '../../utils/api'
import { useAuth } from '../../hooks/useAuth'
import { formatDateTime } from '../../utils/common'
import Header from '../../components/common/Header'
import Sidebar from '../../components/common/Sidebar'
import MobileMenu from '../../components/common/MobileMenu'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorMessage from '../../components/common/ErrorMessage'

export default function Breaks() {
  const { token } = useAuth()
  const [breaks, setBreaks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
const dayNames = {
  0: "Sunday",
  1: "Monday",
  2: "Tuesday",
  3: "Wednesday",
  4: "Thursday",
  5: "Friday",
  6: "Saturday"
};

  useEffect(() => {
    fetchBreaks()
  }, [])

  const fetchBreaks = async () => {
    try {
      setLoading(true)
      const data = await api.getMyBreaks(token)
      setBreaks(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <LoadingSpinner />

  return (
  <div className="flex md:ml-64">
    <MobileMenu />
    <Sidebar />
    <div className="flex-1 w-full md:w-auto">
      <Header />
      <main className="p-3 md:p-4 pt-16 md:pt-6">
        {error && <ErrorMessage message={error} onClose={() => setError(null)} />}

        <h1 className="text-2xl font-bold text-gray-900 mb-4">My Breaks</h1>

        {breaks.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <p className="text-gray-500 text-base">No breaks scheduled</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {breaks.map((b) => (
              <div
                key={b.id}
                className={`rounded-lg shadow p-3 text-sm ${
                  !b.is_active ? "bg-gray-100 opacity-60" : "bg-white"
                }`}
              >
                <div className="flex justify-between items-center mb-1">
                  <h3 className="text-base font-semibold text-gray-900 truncate">
                    {b.reason || "Break"}
                  </h3>
                  <span className="text-xs px-2 py-1 bg-gray-200 rounded">
                    {dayNames[b.day_of_week] || "Unknown"}

                  </span>
                </div>

                {b.is_active ? (
  <div className="mt-2">
    <p className="text-xs text-gray-500 mb-1">Time</p>

    <div className="flex items-center gap-2 text-sm font-medium">
      <span>{b.start_time}</span>
      <span className="text-gray-400">→</span>
      <span>{b.end_time}</span>
    </div>
  </div>
) : (
  <p className="text-gray-600 text-sm">لا يوجد استراحة</p>
)}

              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  </div>
)
}
