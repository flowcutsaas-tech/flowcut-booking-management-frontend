import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { useState } from 'react'
const tenant = window.location.pathname.split('/')[1]

export default function Sidebar() {
  const { user } = useAuth()
  const location = useLocation()

  // IMPORTANT: This must exist
  const [open, setOpen] = useState(false)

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
    { path: '/admin/profile', label: 'Profile', icon: '👤' },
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
      {/* MOBILE OPEN BUTTON */}
      <button
        onClick={() => setOpen(true)}
        className="md:hidden fixed top-4 left-4 z-50 bg-gray-800 text-white p-2 rounded shadow"
      >
        ☰
      </button>

      {/* MOBILE OVERLAY */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black bg-opacity-40 z-40 md:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`
          fixed left-0 
          top-16 
          w-64 
          h-[calc(100vh-4rem)]
          bg-gray-800 text-white 
          z-50 
          
          transform transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}

          md:translate-x-0
        `}
      >
        <div className="p-6 flex justify-between items-center md:block">
          <h2 className="text-2xl font-bold">Barbershop</h2>

          {/* CLOSE ON MOBILE */}
          <button
            onClick={() => setOpen(false)}
            className="md:hidden text-white text-2xl"
          >
            ×
          </button>
        </div>

        <nav className="space-y-2 px-4 py-4">
          {links.map(link => (
            // <Link
            //   key={link.path}
            //   to={link.path}
            //   onClick={() => setOpen(false)}
            //   className={`block px-4 py-3 rounded transition 
            //     ${location.pathname === link.path
            //       ? "bg-blue-600 text-white"
            //       : "text-gray-300 hover:bg-gray-700"
            //     }`}
            // >
            <Link
  key={link.path}
  to={`/${tenant}${link.path}`}
  onClick={() => setOpen(false)}
  className={`block px-4 py-3 rounded transition 
    ${location.pathname === `/${tenant}${link.path}`
      ? "bg-blue-600 text-white"
      : "text-gray-300 hover:bg-gray-700"
    }`}
>

              <span className="mr-2">{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </nav>
      </aside>
    </>
  )
}
