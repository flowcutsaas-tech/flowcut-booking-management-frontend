// import { Navigate } from 'react-router-dom'
// import { useAuth } from '../hooks/useAuth'
// import LoadingSpinner from './common/LoadingSpinner'

// export default function ProtectedRoute({ children, requiredRole = null }) {
//   const { user, loading, token } = useAuth()

//   if (loading) {
//     return <LoadingSpinner />
//   }

//   if (!token || !user) {
//     return <Navigate to="/" replace />
//   }

//   if (requiredRole && user.role !== requiredRole) {
//     return <Navigate to="/" replace />
//   }

//   return children
// }
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import LoadingSpinner from './common/LoadingSpinner'

export default function ProtectedRoute({ children, requiredRole = null }) {
  const { user, loading, token } = useAuth()
  const location = useLocation()

  if (loading) {
    return <LoadingSpinner />
  }

  const tenant = location.pathname.split('/')[1]

  if (!token || !user) {
    return <Navigate to={`/${tenant}`} replace />
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to={`/${tenant}`} replace />
  }

  return children
}
