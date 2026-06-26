// src/components/confirmation/PassengerSummary.jsx

export default function PassengerSummary({ passengers, payment }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100
      shadow-sm mb-5">

      {/* Header */}
      <div className="flex items-center gap-3 px-6 py-4
        border-b border-gray-100">
        <div className="w-10 h-10 bg-purple-50 rounded-xl flex
          items-center justify-center text-xl">
          👤
        </div>
        <div>
          <h2 className="font-bold text-gray-800">Passenger & Payment</h2>
          <p className="text-gray-400 text-sm">
            Booking details summary
          </p>
        </div>
      </div>

      <div className="p-6">

        {/* Passengers */}
        <h3 className="font-semibold text-gray-700 text-sm mb-4
          uppercase tracking-widest">
          Passengers
        </h3>

        <div className="space-y-3 mb-6">
          {passengers.map((p, i) => (
            <div key={i}
              className="flex items-center gap-4 bg-gray-50 rounded-xl
                p-4 border border-gray-100">

              {/* Avatar */}
              <div className="w-10 h-10 rounded-full bg-sky-500 text-white
                flex items-center justify-center font-bold text-sm
                shrink-0">
                {p.firstName[0]}{p.lastName[0]}
              </div>

              {/* Info */}
              <div className="flex-1">
                <p className="font-semibold text-gray-800">
                  {p.title}. {p.firstName} {p.lastName}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {p.gender} · DOB: {p.dob} · {p.nationality}
                </p>
              </div>

              {/* Seat */}
              <div className="text-right">
                <span className="bg-sky-50 border border-sky-100
                  text-sky-600 text-xs font-bold px-3 py-1.5
                  rounded-lg">
                  Seat {p.seat}
                </span>
                <p className="text-xs text-gray-400 mt-1">
                  {p.type}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-gray-100 my-6" />

        {/* Payment Summary */}
        <h3 className="font-semibold text-gray-700 text-sm mb-4
          uppercase tracking-widest">
          Payment Summary
        </h3>

        <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
          <div className="space-y-3 mb-4">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Base Fare
                ({payment.passengers} Passenger)</span>
              <span className="text-gray-700 font-medium">
                ₹{payment.baseFare.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Taxes & Fees</span>
              <span className="text-gray-700 font-medium">
                ₹{payment.taxes.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Convenience Fee</span>
              <span className="text-gray-700 font-medium">
                ₹{payment.fees.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-green-500">Discount Applied</span>
              <span className="text-green-500 font-medium">
                - ₹{payment.discount.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="flex justify-between items-center
            border-t border-gray-200 pt-4">
            <span className="font-bold text-gray-800">Amount Paid</span>
            <span className="text-2xl font-extrabold text-green-500">
              ₹{payment.total.toLocaleString()}
            </span>
          </div>

          {/* Payment Method */}
          <div className="mt-4 flex items-center gap-2 bg-white
            rounded-xl px-4 py-3 border border-gray-100">
            <span className="text-xl">💳</span>
            <div>
              <p className="text-sm font-semibold text-gray-700">
                {payment.method}
              </p>
              <p className="text-xs text-gray-400">
                {payment.cardLast4
                  ? `Ending in ****${payment.cardLast4}`
                  : "Payment successful"}
              </p>
            </div>
            <span className="ml-auto bg-green-50 border border-green-200
              text-green-600 text-xs font-bold px-2 py-1 rounded-lg">
              Paid
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}