import { formatDateTime, getStatusColor, getStatusLabel } from "../../utils/common"

export default function BarberBookingCard({ booking, onStatusChange }) {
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

        {/* LEFT SIDE */}
        <div className="border-r md:pr-4">
          
          <div className="mb-3">
            <p className="text-gray-500 text-sm">Service</p>
            <p className="text-gray-900 font-medium">{booking.service?.name}</p>
          </div>

          <div className="mb-3">
            <p className="text-gray-500 text-sm">Date & Time</p>
            <p className="text-gray-900 font-medium">
              {formatDateTime(booking.appointment_date)}
            </p>
          </div>

          <div className="mb-3">
            <p className="text-gray-500 text-sm">Duration</p>
            <p className="text-gray-900 font-medium">
              {booking.service?.duration_minutes} min
            </p>
          </div>

          <div className="mb-3">
            <p className="text-gray-500 text-sm">Customer Phone</p>
            <p className="text-blue-600 font-medium">{booking.customer_phone}</p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="md:pl-4 flex items-center gap-4">

          {/* Barber image */}
          <img
            src={booking.barber?.photo_url}
            className="w-16 h-16 rounded-full border object-cover"
          />

          <div>
            <p className="text-gray-500 text-sm">Barber</p>
            <p className="text-gray-900 font-semibold">{booking.barber?.name}</p>

            {booking.barber?.phone && (
              <p className="text-blue-600 text-sm mt-1">{booking.barber.phone}</p>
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

      {/* ACTION BUTTONS */}
      <div className="flex justify-end items-center mt-6 pt-4 border-t gap-3">

        {/* If pending or confirmed → show actions */}
        {(booking.status === "pending" || booking.status === "confirmed") && (
          <>
            <button
              onClick={() => {
                if (confirm("Are you sure the booking is completed?")) {
                    onStatusChange(booking.id, "completed")
                }
                }}

              className="px-4 py-2 text-white bg-green-600 hover:bg-green-700 rounded-lg text-sm font-semibold"
            >
              Complete
            </button>

            <button
              onClick={() => {
                if (confirm("Mark this booking as NO-SHOW (customer did not come)?")) {
                    onStatusChange(booking.id, "no_show")
                }
                }}

              className="px-4 py-2 text-white bg-red-600 hover:bg-red-700 rounded-lg text-sm font-semibold"
            >
              No-show
            </button>
          </>
        )}

        {/* If already completed/no_show/cancelled → no buttons */}
      </div>
    </div>
  )
}
