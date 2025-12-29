import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

export default function MobileMenu() {
  const { user } = useAuth()
  const location = useLocation()
  const [isOpen, setIsOpen] = useState(false)

  const isAdmin = user?.role === 'admin'

  const adminLinks = [
    { path: '/admin', label: 'Dashboard', icon: '📊' },
    { path: '/admin/barbers', label: 'Barbers', icon: '💈' },
    { path: '/admin/services', label: 'Services', icon: '✂️' },
    { path: '/admin/bookings', label: 'Bookings', icon: '📅' },
    { path: '/admin/schedules', label: 'Schedules', icon: '🕐' },
    { path: '/admin/breaks', label: 'Breaks', icon: '☕' },
    { path: '/admin/timeoff', label: 'Time Off', icon: '🏖️' },
    { path: '/admin/holidays', label: 'Holidays', icon: '🎉' },
    { path: '/admin/whatsapp', label: 'WhatsApp', icon: '💬' },
    { path: '/admin/settings', label: 'Settings', icon: '⚙️' },
  ]

  const barberLinks = [
    { path: '/barber', label: 'My Bookings', icon: '📅' },
    { path: '/barber/schedule', label: 'Schedule', icon: '🕐' },
    { path: '/barber/breaks', label: 'Breaks', icon: '☕' },
    { path: '/barber/timeoff', label: 'Time Off', icon: '🏖️' },
    { path: '/barber/profile', label: 'Profile', icon: '👤' },
  ]

  const links = isAdmin ? adminLinks : barberLinks

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-gray-800 text-white rounded-lg"
      >
        ☰
      </button>

      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      <nav
        className={`md:hidden fixed left-0 top-0 h-full w-64 bg-gray-800 text-white transform transition-transform duration-300 z-40 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 border-b border-gray-700">
          <h2 className="text-2xl font-bold">Barbershop</h2>
        </div>
        <div className="space-y-2 px-4 py-6 overflow-y-auto h-[calc(100vh-120px)]">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-3 rounded transition ${
                location.pathname === link.path
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-300 hover:bg-gray-700'
              }`}
            >
              <span className="mr-2">{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </>
  )
}
