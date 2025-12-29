import { useEffect, useState } from 'react'
import { api } from '../../utils/api'
import { useAuth } from '../../hooks/useAuth'
import Header from '../../components/common/Header'
import Sidebar from '../../components/common/Sidebar'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorMessage from '../../components/common/ErrorMessage'

export default function Schedule() {
  const { token } = useAuth()
  const [schedule, setSchedule] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
const daysMap = {
  0: "Sunday",
  1: "Monday",
  2: "Tuesday",
  3: "Wednesday",
  4: "Thursday",
  5: "Friday",
  6: "Saturday",
};

  useEffect(() => {
    fetchSchedule()
  }, [])

  const fetchSchedule = async () => {
    try {
      setLoading(true)
      const data = await api.getMySchedule(token)
      setSchedule(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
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

          <h1 className="text-3xl font-bold text-gray-900 mb-6">My Schedule</h1>

          {schedule.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <p className="text-gray-500 text-lg">No schedule set</p>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Day</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Start Time</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">End Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
  {schedule.map((item, index) => (
    <tr
      key={index}
      className={
        item.is_active
          ? ""
          : "bg-gray-100 opacity-60"
      }
    >
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
        {daysMap[item.day_of_week ] || "Unknown"}
      </td>

      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {item.is_active ? item.start_time : "—"}
      </td>

      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {item.is_active ? item.end_time : "—"}
      </td>
    </tr>
  ))}
</tbody>

              </table>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
