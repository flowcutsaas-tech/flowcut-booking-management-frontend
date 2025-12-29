import { Routes, Route } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'

// Admin pages
import AdminHome from './pages/admin/Home'
import Barbers from './pages/admin/Barbers'
import Services from './pages/admin/Services'
import AdminBookings from './pages/admin/Bookings'
import Schedules from './pages/admin/Schedules'
import Breaks from './pages/admin/Breaks'
import TimeOff from './pages/admin/TimeOff'
import Holidays from './pages/admin/Holidays'
import WhatsApp from './pages/admin/WhatsApp'
import AdminSettings from './pages/admin/Settings'
import Profile from './pages/admin/Profile'

// Barber pages
import BarberBooking from './pages/barber/Booking'
import BarberSchedule from './pages/barber/Schedule'
import BarberBreaks from './pages/barber/Breaks'
import BarberTimeOff from './pages/barber/TimeOff'
import BarberProfile from './pages/barber/Profile'

export default function TenantRoutes() {
  return (
    <Routes>
      {/* Login داخل tenant */}
      <Route index element={<Login />} />

      <Route path="login" element={<Login />} />

      {/* Admin */}
      <Route path="admin" element={
        <ProtectedRoute requiredRole="admin">
          <AdminHome />
        </ProtectedRoute>
      } />
      <Route path="admin/barbers" element={
        <ProtectedRoute requiredRole="admin">
          <Barbers />
        </ProtectedRoute>
      } />
      <Route path="admin/services" element={
        <ProtectedRoute requiredRole="admin">
          <Services />
        </ProtectedRoute>
      } />
      <Route path="admin/bookings" element={
        <ProtectedRoute requiredRole="admin">
          <AdminBookings />
        </ProtectedRoute>
      } />
      <Route path="admin/schedules" element={
        <ProtectedRoute requiredRole="admin">
          <Schedules />
        </ProtectedRoute>
      } />
      <Route path="admin/breaks" element={
        <ProtectedRoute requiredRole="admin">
          <Breaks />
        </ProtectedRoute>
      } />
      <Route path="admin/timeoff" element={
        <ProtectedRoute requiredRole="admin">
          <TimeOff />
        </ProtectedRoute>
      } />
      <Route path="admin/holidays" element={
        <ProtectedRoute requiredRole="admin">
          <Holidays />
        </ProtectedRoute>
      } />
      <Route path="admin/whatsapp" element={
        <ProtectedRoute requiredRole="admin">
          <WhatsApp />
        </ProtectedRoute>
      } />
      <Route path="admin/settings" element={
        <ProtectedRoute requiredRole="admin">
          <AdminSettings />
        </ProtectedRoute>
      } />
      <Route path="admin/profile" element={
        <ProtectedRoute requiredRole="admin">
          <Profile />
        </ProtectedRoute>
      } />

      {/* Barber */}
      <Route path="barber" element={
        <ProtectedRoute requiredRole="barber">
          <BarberBooking />
        </ProtectedRoute>
      } />
      <Route path="barber/schedule" element={
        <ProtectedRoute requiredRole="barber">
          <BarberSchedule />
        </ProtectedRoute>
      } />
      <Route path="barber/breaks" element={
        <ProtectedRoute requiredRole="barber">
          <BarberBreaks />
        </ProtectedRoute>
      } />
      <Route path="barber/timeoff" element={
        <ProtectedRoute requiredRole="barber">
          <BarberTimeOff />
        </ProtectedRoute>
      } />
      <Route path="barber/profile" element={
        <ProtectedRoute requiredRole="barber">
          <BarberProfile />
        </ProtectedRoute>
      } />
    </Routes>
  )
}
