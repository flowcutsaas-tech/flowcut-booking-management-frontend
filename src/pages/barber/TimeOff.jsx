import { useEffect, useState } from 'react'
import { api } from '../../utils/api'
import { useAuth } from '../../hooks/useAuth'
import { formatDate, getStatusColor } from '../../utils/common'
import Header from '../../components/common/Header'
import Sidebar from '../../components/common/Sidebar'
import MobileMenu from '../../components/common/MobileMenu'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorMessage from '../../components/common/ErrorMessage'

export default function TimeOff() {
  const { token } = useAuth()
  const [timeOffs, setTimeOffs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchTimeOffs()
  }, [])

  const fetchTimeOffs = async () => {
    try {
      setLoading(true)
      const data = await api.getMyTimeOffs(token)
      setTimeOffs(data)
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
        <main className="p-4 md:p-6 pt-16 md:pt-6">
          {error && <ErrorMessage message={error} onClose={() => setError(null)} />}

          <h1 className="text-3xl font-bold text-gray-900 mb-6">My Time Off Requests</h1>

          {timeOffs.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <p className="text-gray-500 text-lg">No time off requests</p>
            </div>
          ) : (
            <div className="space-y-4">
              {timeOffs.map((timeOff) => (
                <div key={timeOff.id} className="bg-white rounded-lg shadow p-6">
                  <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{timeOff.reason}</h3>
                      <p className="text-sm text-gray-600 mt-1">
                        {formatDate(timeOff.start_date )} to {formatDate(timeOff.end_date )}
                      </p>
                    </div>
                    <span className={`px-3 py-1 text-sm font-semibold rounded-full ${getStatusColor(timeOff.is_active)}`}>
                      {timeOff.is_active}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
