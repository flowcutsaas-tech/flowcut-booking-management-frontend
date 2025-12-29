// const API_BASE_URL = '/api'
// const API_BASE_URL = "http://127.0.0.1:8010/api";
const tenant = window.location.pathname.split('/')[1];

const API_BASE_URL = `http://127.0.0.1:8010/api/${tenant}`;
// console.log("TENANT =", tenant);



// const API_BASE_URL = "http://192.168.0.178:8000/api";

// export async function apiRequest(method, endpoint, data = null, token = null) {
//   const options = {
//     method,
//     headers: {
//       'Content-Type': 'application/json',
//       ...(token && { Authorization: `Bearer ${token}` }),
//     },
//   }

//   if (data && (method === 'POST' || method === 'PUT')) {
//     options.body = JSON.stringify(data)
//   }

//   try {
//     console.log("REQUEST TO:", `${API_BASE_URL}${endpoint}`);

//     const response = await fetch(`${API_BASE_URL}${endpoint}`, options)

//     if (!response.ok) {
//       const error = await response.json()
//       throw new Error(error.error || `HTTP ${response.status}`)
//     }

//     return await response.json()
//   } catch (error) {
//     console.error('API Error:', error)
//     throw error
//   }
// }
export async function apiRequest(method, endpoint, data = null, token = null) {
  console.log("🔥 API FILE LOADED");
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  }

  if (data && (method === 'POST' || method === 'PUT')) {
    options.body = JSON.stringify(data)
  }

 try {
  
  // console.log("REQUEST TO:", `${API_BASE_URL}${endpoint}`);
  // console.log("TENANT =", tenant);

  const response = await fetch(`${API_BASE_URL}${endpoint}`, options)

    // إذا كانت الاستجابة 401 → امسح التوكن وارجع المستخدم لصفحة تسجيل الدخول
    // if (response.status === 401) {
    //   localStorage.removeItem('token')
    //   window.location.href = '/login'
    //   return
    // }
    if (response.status === 401) {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
  window.location.href = `/${tenant}`
  return
}


    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || `HTTP ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error('API Error:', error)
    throw error
  }
}

export const api = {
  // Auth
  login: (email, password) =>
    apiRequest('POST', '/auth/login', { email, password }),
  logout: (token) =>
    apiRequest('POST', '/auth/logout', null, token),
  getMe: (token) =>
    apiRequest('GET', '/auth/me', null, token),

  // Services
  getServices: (token) =>
    apiRequest('GET', '/services', null, token),
  getService: (id, token) =>
    apiRequest('GET', `/services/${id}`, null, token),
  createService: (data, token) =>
    apiRequest('POST', '/services', data, token),
  updateService: (id, data, token) =>
    apiRequest('PUT', `/services/${id}`, data, token),
  deleteService: (id, token) =>
    apiRequest('DELETE', `/services/${id}`, null, token),

  // Bookings
  getBookings: (token) =>
    apiRequest('GET', '/bookings', null, token),
  getBooking: (id, token) =>
    apiRequest('GET', `/bookings/${id}`, null, token),
  createBooking: (data, token) =>
    apiRequest('POST', '/bookings', data, token),
  updateBooking: (id, data, token) =>
    apiRequest('PUT', `/bookings/${id}`, data, token),
  deleteBooking: (id, token) =>
    apiRequest('DELETE', `/bookings/${id}`, null, token),

  // Barber Schedules
  getSchedules: (token) =>
    apiRequest('GET', '/barber-schedules', null, token),
  getSchedule: (id, token) =>
    apiRequest('GET', `/barber-schedules/${id}`, null, token),
  createSchedule: (data, token) =>
    apiRequest('POST', '/barber-schedules', data, token),
  updateSchedule: (id, data, token) =>
    apiRequest('PUT', `/barber-schedules/${id}`, data, token),
  deleteSchedule: (id, token) =>
    apiRequest('DELETE', `/barber-schedules/${id}`, null, token),

  // Barber Breaks
  getBreaks: (token) =>
    apiRequest('GET', '/barber-breaks', null, token),
  getBreak: (id, token) =>
    apiRequest('GET', `/barber-breaks/${id}`, null, token),
  createBreak: (data, token) =>
    apiRequest('POST', '/barber-breaks', data, token),
  updateBreak: (id, data, token) =>
    apiRequest('PUT', `/barber-breaks/${id}`, data, token),
  deleteBreak: (id, token) =>
    apiRequest('DELETE', `/barber-breaks/${id}`, null, token),
toggleBreak: (id, token) =>
  apiRequest('PATCH', `/barber-breaks/${id}/toggle`, null, token),

  // Time Off
  getTimeOffs: (token) =>
    apiRequest('GET', '/barber-timeoff', null, token),
  getTimeOff: (id, token) =>
    apiRequest('GET', `/barber-timeoff/${id}`, null, token),
  createTimeOff: (data, token) =>
    apiRequest('POST', '/barber-timeoff', data, token),
  updateTimeOff: (id, data, token) =>
    apiRequest('PUT', `/barber-timeoff/${id}`, data, token),
  deleteTimeOff: (id, token) =>
    apiRequest('DELETE', `/barber-timeoff/${id}`, null, token),

  // Holidays
  getHolidays: (token) =>
    apiRequest('GET', '/annual-holidays', null, token),
  getHoliday: (id, token) =>
    apiRequest('GET', `/annual-holidays/${id}`, null, token),
  createHoliday: (data, token) =>
    apiRequest('POST', '/annual-holidays', data, token),
  updateHoliday: (id, data, token) =>
    apiRequest('PUT', `/annual-holidays/${id}`, data, token),
  deleteHoliday: (id, token) =>
    apiRequest('DELETE', `/annual-holidays/${id}`, null, token),

  // WhatsApp Messages
  getWhatsAppMessages: (token) =>
    apiRequest('GET', '/whatsapp-messages', null, token),
  getWhatsAppMessage: (id, token) =>
    apiRequest('GET', `/whatsapp-messages/${id}`, null, token),
  createWhatsAppMessage: (data, token) =>
    apiRequest('POST', '/whatsapp-messages', data, token),
  updateWhatsAppMessage: (id, data, token) =>
    apiRequest('PUT', `/whatsapp-messages/${id}`, data, token),
  deleteWhatsAppMessage: (id, token) =>
    apiRequest('DELETE', `/whatsapp-messages/${id}`, null, token),

  // WhatsApp Chat
getWhatsAppThreads: (token) =>
  apiRequest('GET', '/whatsapp/threads', null, token),

getWhatsAppMessagesByPhone: (phone, token) =>
  apiRequest('GET', `/whatsapp/messages?phone=${encodeURIComponent(phone)}`, null, token),

  // Barber specific
  getMyBookings: (token) =>
    apiRequest('GET', '/barber/bookings', null, token),
  getMySchedule: (token) =>
    apiRequest('GET', '/barber/schedule', null, token),
  getMyBreaks: (token) =>
    apiRequest('GET', '/barber/breaks', null, token),
  getMyTimeOffs: (token) =>
    apiRequest('GET', '/barber/timeoff', null, token),
  updateProfile: (data, token) =>
    apiRequest('POST', '/barber/profile', data, token),
getProfile: (token) =>
  apiRequest('GET', '/barber/profile', null, token),

  // Admin
  getBarbers: (token) =>
    apiRequest('GET', '/admin/barbers', null, token),
  createBarber: (data, token) =>
    apiRequest('POST', '/admin/barbers', data, token),
  updateBarber: (id, data, token) =>
    apiRequest('PUT', `/admin/barbers/${id}`, data, token),
  deleteBarber: (id, token) =>
    apiRequest('DELETE', `/admin/barbers/${id}`, null, token),

  getSettings: (token) =>
    apiRequest('GET', '/admin/settings', null, token),
  updateSetting: (key, data, token) =>
    apiRequest('PUT', `/admin/settings/${key}`, data, token),
  
  getAdminProfile: (token) =>
  apiRequest("GET", "/admin/profile", null, token),

updateAdminProfile: (data, token) =>
  apiRequest("POST", "/admin/profile", data, token),

}
