import { useState } from 'react'
// import axios from 'axios'
import api from '../lib/api'

// import { useNavigate } from 'react-router-dom'
import { useNavigate, useParams } from 'react-router-dom'

import { useAuth } from '../hooks/useAuth'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
const { tenant } = useParams()
  const { login } = useAuth()

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      // const response = await axios.post('/api/auth/login', {
        const response = await api.post('/auth/login', {
        email,
        password,
      })

      const { token, barber } = response.data

      // Save inside AuthContext (correct)
      login(token, barber)
localStorage.setItem('tenant', window.location.pathname.split('/')[1])
      // Navigate by role
      // if (barber.role === 'admin') {
      //   navigate('/admin')
      // } else {
      //   navigate('/barber')
      // }
      if (barber.role === 'admin') {
  navigate(`/${tenant}/admin`, { replace: true })
} else {
  navigate(`/${tenant}/barber`, { replace: true })
}

    } catch (err) {
      setError(err.response?.data?.error || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-blue-700">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Barbershop Booking
        </h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="your@email.com"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition duration-200 disabled:opacity-50"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="text-center text-gray-600 mt-6 text-sm">
          Demo Credentials:<br />
          Email: asaad@laclasse.nl<br />
          Password: password
        </p>
      </div>
    </div>
  )
}
