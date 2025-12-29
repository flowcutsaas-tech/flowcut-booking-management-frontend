import { formatDateTime, getStatusColor, getStatusLabel } from "../../utils/common"
const handleBarberPhone = (phone) => {
  const clean = phone.replace('+', '');

  const opts = [
    { label: "Call", url: `tel:${phone}` },
    { label: "WhatsApp", url: `https://wa.me/${clean}` },
    { label: "WhatsApp Business", url: `https://wa.me/${clean}?app_absent=0` },
  ];

  const choice = confirm(
    `Choose:\n1) Call\n2) WhatsApp\n3) WhatsApp Business\n\nClick OK for WhatsApp, Cancel for Call.`
  );

  // لو تريد نافذة خيارات أنظف، نبدلها لاحقاً
  window.location.href = choice ? opts[1].url : opts[0].url;
};

export default function BookingCard({ booking, onStatusChange, onDelete }) {
  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 mb-6 max-w-3xl mx-auto hover:shadow-lg transition">

      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-900">{booking.customer_name}</h3>
          <p className="text-gray-500 text-sm">#{booking.booking_code}</p>
        </div>

        <span
          className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusColor(
            booking.status
          )}`}
        >
          {getStatusLabel(booking.status)}
        </span>
      </div>

      {/* Content grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* LEFT SIDE (Booking details) */}
        <div className="border-r md:pr-4">
          
          <div className="mb-3">
            <p className="text-gray-500 text-sm">Service</p>
            <p className="text-gray-900 font-medium">{booking.service?.name}</p>
          </div>

          <div className="mb-3">
            <p className="text-gray-500 text-sm">Date & Time</p>
            <p className="text-gray-900 font-medium">{formatDateTime(booking.appointment_date)}</p>
          </div>

          <div className="mb-3">
            <p className="text-gray-500 text-sm">Duration</p>
            <p className="text-gray-900 font-medium">{booking.service?.duration_minutes} min</p>
          </div>

          <div className="mb-3">
            <p className="text-gray-500 text-sm">Customer Phone</p>

            {/* PHONE ACTIONS */}
            <div className="flex items-center gap-2 mt-4">

  {/* CALL */}
  <a
    href={`tel:${booking.customer_phone}`}
    className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition flex items-center justify-center"
    title="Call customer"
  >
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.06A19.5 19.5 0 0 1 3.14 9.81 19.79 19.79 0 0 1 0 1.92 2 2 0 0 1 2 0h3a2 2 0 0 1 2 1.72 12.58 12.58 0 0 0 .7 2.81 2 2 0 0 1-.45 2L6.1 7.92a16 16 0 0 0 6 6l1.39-1.15a2 2 0 0 1 2-.45 12.58 12.58 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  </a>

  {/* WHATSAPP */}
  <a
    href={`https://wa.me/${booking.customer_phone.replace('+', '')}`}
    target="_blank"
    className="p-2 bg-green-500 text-white rounded-full hover:bg-green-600 transition flex items-center justify-center"
    title="WhatsApp"
  >
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 32 32" fill="currentColor">
      <path d="M16.04 2.01C8.5 2.01 2.36 8.15 2.36 15.67c0 2.73.79 5.39 2.3 7.69L2.02 30l6.82-2.58c2.23 1.22 4.75 1.88 7.2 1.88h.01c7.53 0 13.67-6.14 13.67-13.66S23.57 2.01 16.04 2.01zm7.97 19.54c-.33.92-1.94 1.77-2.71 1.89-.69.11-1.56.16-2.51-.16-.58-.19-1.33-.43-2.29-.84-4.03-1.74-6.66-5.81-6.87-6.09-.2-.29-1.64-2.17-1.64-4.15s1.04-2.96 1.41-3.36c.36-.4.79-.5 1.06-.5.26 0 .53 0 .77.01.25.01.58-.09.91.69.33.79 1.12 2.74 1.22 2.94.1.2.16.43.03.7-.13.28-.19.43-.39.67-.19.24-.41.54-.58.73-.19.2-.39.42-.17.83.22.4.98 1.62 2.1 2.63 1.45 1.3 2.67 1.71 3.08 1.89.4.17.64.14.88-.09.24-.22 1.02-1.19 1.29-1.6.28-.4.56-.33.91-.2.36.14 2.29 1.08 2.68 1.28.4.2.66.3.76.47.11.17.11.98-.22 1.9z"/>
    </svg>
  </a>

  {/* WHATSAPP BUSINESS */}
  <a
    href={`https://wa.me/${booking.customer_phone.replace('+', '')}?app_absent=0`}
    target="_blank"
    className="p-2 bg-emerald-600 text-white rounded-full hover:bg-emerald-700 transition flex items-center justify-center"
    title="WhatsApp Business"
  >
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 .01a11.97 11.97 0 0 0-12 12c0 2.11.55 4.16 1.6 5.98L.07 24l6.27-1.51A11.94 11.94 0 0 0 12 24a11.97 11.97 0 0 0 12-12c0-6.62-5.38-11.99-12-11.99zm6.41 17.16c-.27.77-1.57 1.52-2.13 1.61-.55.1-1.29.14-2.09-.13-.48-.16-1.11-.36-1.9-.72-3.34-1.44-5.53-4.81-5.7-5.05-.17-.24-1.36-1.8-1.36-3.45s.86-2.47 1.16-2.79c.3-.33.65-.42.87-.42.22 0 .44 0 .64.01.21.01.48-.08.75.57.27.66.92 2.3 1 2.48.08.17.13.36.02.58-.11.22-.16.36-.32.56-.16.2-.35.46-.5.62-.16.17-.34.36-.15.72.19.35.84 1.41 1.78 2.29 1.23 1.15 2.27 1.52 2.63 1.68.34.14.55.12.77-.08.21-.2.87-1.02 1.1-1.37.24-.34.47-.28.76-.17.29.11 1.93.9 2.25 1.06.34.17.55.25.63.39.09.14.09.82-.18 1.59z"/>
    </svg>
  </a>

</div>

          </div>

        </div>

        {/* RIGHT SIDE (Barber info) */}
        <div className="md:pl-4 flex items-center gap-4">

          {/* Barber image */}
          <img
            src={booking.barber?.photo_url}
            className="w-16 h-16 rounded-full border object-cover"
          />

          <div>
            <p className="text-gray-500 text-sm">Barber</p>
            <p className="text-gray-900 font-semibold">{booking.barber?.name}</p>
{/* Barber phone */}
{booking.barber?.phone && (
  <button
    onClick={() => handleBarberPhone(booking.barber.phone)}
    className="text-blue-600 hover:text-blue-800 underline text-sm mt-1"
  >
    {booking.barber.phone}
  </button>
)}

            {booking.barber?.telegram_chat_id && (
              <p className="text-gray-500 text-xs mt-1">
                Telegram: {booking.barber.telegram_chat_id}
              </p>
            )}
          </div>

        </div>
      </div>

      {/* NOTES */}
      {booking.notes && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <p className="text-gray-500 text-sm mb-1">Notes</p>
          <p className="text-gray-800 text-sm">{booking.notes}</p>
        </div>
      )}

      {/* ACTIONS (BOTTOM BAR) */}
      <div className="flex justify-between items-center mt-6 pt-4 border-t">

        {/* Status */}
        <div className="flex gap-2">

          {booking.status === "pending" && (
            <button
              onClick={() => onStatusChange(booking.id, "confirmed")}
              className="px-4 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-semibold"
            >
              Confirm
            </button>
          )}

          {booking.status === "confirmed" && (
            <>
              <button
                onClick={() => onStatusChange(booking.id, "completed")}
                className="px-4 py-2 text-white bg-green-600 hover:bg-green-700 rounded-lg text-sm font-semibold"
              >
                Complete
              </button>

              <button
                onClick={() => onStatusChange(booking.id, "cancelled")}
                className="px-4 py-2 text-white bg-red-600 hover:bg-red-700 rounded-lg text-sm font-semibold"
              >
                Cancel
              </button>
            </>
          )}
        </div>

        {/* DELETE BUTTON */}
        <button
  onClick={() => onDelete(booking.id)}
  className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white hover:bg-red-700 rounded-lg text-sm font-semibold shadow-sm"
>
  <svg xmlns="http://www.w3.org/2000/svg" 
       fill="none" viewBox="0 0 24 24" 
       strokeWidth="1.5" stroke="currentColor" 
       className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" 
          d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21a48.108 48.108 0 01-12.456 0M16.5 5.79V4.5a2.25 2.25 0 00-2.25-2.25h-4.5A2.25 2.25 0 007.5 4.5v1.29m9 0H7.5" />
  </svg>

  Delete
</button>


      </div>
    </div>
  )
}
