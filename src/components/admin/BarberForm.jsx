import { useState } from 'react'

export default function BarberForm({ barber, onSubmit, loading }) {
  const [formData, setFormData] = useState(barber || {
    name: '',
    email: '',
    phone: '',
    password: '',
    photo_url: '',
    role: 'barber',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-gray-700 font-semibold mb-2">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
<div>
  <label className="block text-gray-700 font-semibold mb-2">Telegram Chat ID</label>
  <input
    type="text"
    name="telegram_chat_id"
    value={formData.telegram_chat_id || ""}
    onChange={handleChange}
    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
  />
</div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2">Phone</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {!barber && (
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
        )}

        <div>
          <label className="block text-gray-700 font-semibold mb-2">Role</label>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="barber">Barber</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2">Photo URL</label>
          <input
            type="url"
            name="photo_url"
            value={formData.photo_url}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
<div>
  <label className="block text-gray-700 font-semibold mb-2">Active Status</label>

  <label className="inline-flex items-center cursor-pointer">
    <input
      type="checkbox"
      name="isActive"
      checked={!!formData.is_active}
      onChange={(e) =>
        setFormData(prev => ({
          ...prev,
          is_active: e.target.checked ? 1 : 0
        }))
      }
      className="sr-only peer"
    />

    <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer
                    peer-checked:bg-green-500 relative transition">
      <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition 
                      peer-checked:translate-x-5"></div>
    </div>

    <span className="ml-3 text-sm font-medium text-gray-900">
      {formData.is_active ? "Active" : "Inactive"}
    </span>
  </label>
</div>

      <button
        type="submit"
        disabled={loading}
        className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded transition disabled:opacity-50"
      >
        {loading ? 'Saving...' : 'Save Barber'}
      </button>
    </form>
  )
}
