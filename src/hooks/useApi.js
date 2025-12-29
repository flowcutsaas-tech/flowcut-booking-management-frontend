import { useState, useCallback } from 'react'
import { useAuth } from './useAuth'

export function useApi() {
  const { token } = useAuth()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const request = useCallback(async (method, url, data = null) => {
    setLoading(true)
    setError(null)

    try {
      const options = {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` }),
        },
      }

      if (data) {
        options.body = JSON.stringify(data)
      }

      const response = await fetch(`/api${url}`, options)

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'API Error')
      }

      const result = await response.json()
      return result
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [token])

  return { request, loading, error }
}
