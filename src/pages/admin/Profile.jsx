import AdminLayout from "../../layouts/AdminLayout"
import { useEffect, useState } from 'react'
import { api } from '../../utils/api'
import { useAuth } from '../../hooks/useAuth'
import Header from '../../components/common/Header'
import Sidebar from '../../components/common/Sidebar'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ErrorMessage from '../../components/common/ErrorMessage'

export default function Profile() {
  const { user, token, updateUser } = useAuth()

  const [formData, setFormData] = useState({
     name: '',
    phone: '',
    photo_url: '',
    telegram_chat_id: '',
    email: '',
    password: '',
    password_confirmation: ''
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        phone: user.phone || '',
        photo_url: user.photo_url || '',
        telegram_chat_id: user.telegram_chat_id || '',
        email: user.email || '',
        password: '',
        password_confirmation: ''
      })
    }
  }, [user])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const validateForm = () => {
    if (!formData.name.trim()) {
  setError("Name is required.")
  return false
}
    if (!formData.phone.trim()) {
      setError("Phone number is required.")
      return false
    }

    if (!formData.email.trim()) {
      setError("Email is required.")
      return false
    }

    if (
      formData.password &&
      formData.password.length < 6
    ) {
      setError("Password must be at least 6 characters.")
      return false
    }

    if (formData.password && formData.password !== formData.password_confirmation) {
      setError("Passwords do not match.")
      return false
    }

    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setSuccess(false)

    if (!validateForm()) return

    if (!window.confirm("Are you sure you want to save changes?")) return

    try {
      setLoading(true)

      await api.updateAdminProfile(formData, token)

      const fresh = await api.getAdminProfile(token)
      updateUser(fresh)

      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (!user) return <LoadingSpinner />

  return (
    <AdminLayout>

        <main className="p-6 flex justify-center">
          <div className="w-full max-w-xl">

            <h1 className="text-3xl font-bold text-gray-900 mb-6 text-center">
              Admin Profile
            </h1>

            <div className="bg-white rounded-xl shadow p-8">

              
              <div className="flex flex-col items-center mb-6">
                <img
                  src={formData.photo_url || "https://via.placeholder.com/160"}
                  className="w-32 h-32 rounded-full border shadow object-cover mb-4"
                  alt="Profile"
                />
                <h2 className="text-xl font-semibold text-gray-900">{user?.name}</h2>
                <p className="text-gray-600">{user?.email}</p>
                <p className="text-gray-500 text-sm mt-1 capitalize">Role: {user?.role}</p>
              </div>
              {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6 text-center">
                  {error}
                </div>
              )}

              {success && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6 text-center">
                  Profile updated successfully!
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* NAME */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2 text-sm md:text-base">
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2 text-sm md:text-base">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2 text-sm md:text-base">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2 text-sm md:text-base">
                    Photo URL
                  </label>
                  <input
                    type="url"
                    name="photo_url"
                    value={formData.photo_url}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="https://example.com/photo.jpg"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2 text-sm md:text-base">
                    Telegram Chat ID
                  </label>
                  <input
                    type="text"
                    name="telegram_chat_id"
                    value={formData.telegram_chat_id}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2 text-sm md:text-base">
                      New Password
                    </label>
                    <input
                      type="password"
                      name="password"
                      placeholder="Leave empty to keep current"
                      autoComplete="new-password"
                      value={formData.password}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2 text-sm md:text-base">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      name="password_confirmation"
                      placeholder="Confirm password"
                      autoComplete="new-password"
                      value={formData.password_confirmation}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg transition disabled:opacity-50"
                >
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>

              </form>
            </div>
          </div>
        </main>
     </AdminLayout>
  )
}
