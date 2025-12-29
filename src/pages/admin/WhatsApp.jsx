import AdminLayout from "../../layouts/AdminLayout"
import { useEffect, useState } from 'react'
import { api } from '../../utils/api'
import { useAuth } from '../../hooks/useAuth'
import Header from '../../components/common/Header'
// import Sidebar from '../../components/common/Sidebar'
// import MobileMenu from '../../components/common/MobileMenu'
import LoadingSpinner from '../../components/common/LoadingSpinner'
// import ErrorMessage from '../../components/common/ErrorMessage'

export default function WhatsApp() {
  const { token } = useAuth()
  const [threads, setThreads] = useState([])
  const [messages, setMessages] = useState([])
  const [activePhone, setActivePhone] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchThreads()
  }, [])

  const fetchThreads = async () => {
    try {
      setLoading(true)
      const data = await api.getWhatsAppThreads(token)
      setThreads(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const fetchMessages = async (phone) => {
    try {
      setActivePhone(phone)
      const data = await api.getWhatsAppMessagesByPhone(phone, token)
      setMessages(data)
    } catch (err) {
      setError(err.message)
    }
  }

  if (loading) return <LoadingSpinner />

  return (
    <AdminLayout>

      <div className="flex-1 w-full md:w-auto flex">

        {/* LEFT: THREAD LIST */}
        <div className="w-1/3 bg-white border-r overflow-y-auto">
          <h2 className="text-xl font-bold p-4 border-b">Chats</h2>

          {threads.map((t) => (
            <div
              key={t.phone_number}
              onClick={() => fetchMessages(t.phone_number)}
              className={`p-4 cursor-pointer border-b hover:bg-gray-100 ${
                activePhone === t.phone_number ? 'bg-gray-200' : ''
              }`}
            >
              <p className="font-semibold">{t.phone_number}</p>
              <p className="text-xs text-gray-500">{t.last_message_at}</p>
            </div>
          ))}
        </div>

        {/* RIGHT: CHAT MESSAGES */}
        <div className="flex-1 flex flex-col">
          {/* <Header /> */}

          <div className="p-4 border-b bg-white text-xl font-bold">
            {activePhone || "Select a conversation"}
          </div>

          <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`mb-4 flex ${
                  msg.message_type === 'outgoing'
                    ? 'justify-end'
                    : 'justify-start'
                }`}
              >
                <div
                  className={`p-3 rounded-lg max-w-sm ${
                    msg.message_type === 'outgoing'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-300 text-black'
                  }`}
                >
                  {msg.message_content}

                  <div className="text-[10px] text-gray-700 mt-1">
                    {new Date(msg.created_at).toLocaleString()}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </AdminLayout>
  )
}
