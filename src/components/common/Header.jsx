import { useAuth } from '../../hooks/useAuth'
// import { useNavigate } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'



export default function Header({ onMenuClick }) {
  // const { user, logout } = useAuth()
  // const navigate = useNavigate()

  const { user, logout } = useAuth()
const navigate = useNavigate()

  // const handleLogout = () => {
  //   logout()
  //   navigate('/')
  // }
const handleLogout = () => {
  const tenant = localStorage.getItem('tenant')
console.error('Tenant missing on logout')
  logout() // امسح user/token

  if (tenant) {
    navigate(`/${tenant}`, { replace: true })
  } else {
    navigate('/', { replace: true })
  }
}


  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-gray-800 text-white z-50 shadow flex items-center px-4">

      {/* زر فتح السايدبار – يظهر فقط على الموبايل */}
      <button
        onClick={onMenuClick}
        className="md:hidden text-white text-3xl mr-4"
      >
        ☰
      </button>
      <div className="flex-1 flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold">Barbershop</h1>
          <p className="text-xs opacity-70">
            {user?.role === 'admin' ? 'Admin Dashboard' : 'Barber App'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-medium">{user?.name}</span>
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded"
          >
            Logout
          </button>
        </div>
      </div>

    </header>
  )
}
