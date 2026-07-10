// src/components/hotelbooking/StayDetailsForm.jsx

const inputClass = `w-full border border-gray-200
  rounded-xl px-4 py-3 text-sm text-gray-700
  focus:outline-none focus:ring-2 focus:ring-sky-400
  focus:border-transparent transition-all
  placeholder:text-gray-300`;

const labelClass =
  "block text-sm font-medium text-gray-600 mb-1.5";

const errorClass =
  "text-red-400 text-xs mt-1.5 flex items-center gap-1";

export default function StayDetailsForm({
  register,
  errors,
  watch,
}) {
  const checkIn  = watch("checkIn");
  const checkOut = watch("checkOut");

  // Calculate nights
  const nights = checkIn && checkOut
    ? Math.max(
        0,
        Math.ceil(
          (new Date(checkOut) - new Date(checkIn))
          / (1000 * 60 * 60 * 24)
        )
      )
    : 0;

  // Today for min date
  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="bg-white rounded-2xl border
      border-gray-100 shadow-sm p-6 mb-5">

      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-sky-50
          flex items-center justify-center text-xl">
          🏨
        </div>
        <div>
          <h2 className="font-bold text-gray-800 text-lg">
            Stay Details
          </h2>
          <p className="text-gray-400 text-sm">
            Select your check-in and check-out dates
          </p>
        </div>
      </div>

      {/* Check-in & Check-out */}
      <div className="grid grid-cols-1 sm:grid-cols-2
        gap-4 mb-4">

        <div>
          <label className={labelClass}>
            Check-in Date
          </label>
          <input
            type="date"
            min={today}
            {...register("checkIn", {
              required: "Check-in date is required",
            })}
            className={inputClass}
          />
          {errors.checkIn && (
            <p className={errorClass}>
              ⚠ {errors.checkIn.message}
            </p>
          )}
        </div>

        <div>
          <label className={labelClass}>
            Check-out Date
          </label>
          <input
            type="date"
            min={checkIn || today}
            {...register("checkOut", {
              required: "Check-out date is required",
              validate: (val) =>
                !checkIn || val > checkIn ||
                "Check-out must be after check-in",
            })}
            className={inputClass}
          />
          {errors.checkOut && (
            <p className={errorClass}>
              ⚠ {errors.checkOut.message}
            </p>
          )}
        </div>
      </div>

      {/* Nights counter */}
      {nights > 0 && (
        <div className="bg-sky-50 border border-sky-100
          rounded-xl px-4 py-3 mb-4 flex items-center
          gap-3">
          <span className="text-2xl">🌙</span>
          <div>
            <p className="text-sky-700 font-bold">
              {nights} Night{nights > 1 ? "s" : ""}
            </p>
            <p className="text-sky-500 text-xs">
              {checkIn} → {checkOut}
            </p>
          </div>
        </div>
      )}

      {/* Rooms & Guests */}
      <div className="grid grid-cols-1 sm:grid-cols-3
        gap-4 mb-4">

        <div>
          <label className={labelClass}>Rooms</label>
          <select
            {...register("rooms", {
              required: "Required",
            })}
            className={inputClass}>
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {n} Room{n > 1 ? "s" : ""}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass}>Adults</label>
          <select
            {...register("adults", {
              required: "Required",
            })}
            className={inputClass}>
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                {n} Adult{n > 1 ? "s" : ""}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass}>Children</label>
          <select
            {...register("children")}
            className={inputClass}>
            {[0, 1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "Child" : "Children"}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Room Type */}
      <div className="mb-4">
        <label className={labelClass}>Room Type</label>
        <div className="grid grid-cols-1 sm:grid-cols-3
          gap-3">
          {[
            {
              value: "standard",
              label: "Standard Room",
              icon:  "🛏",
              desc:  "1 Queen Bed",
            },
            {
              value: "deluxe",
              label: "Deluxe Room",
              icon:  "🛏",
              desc:  "1 King Bed + View",
            },
            {
              value: "suite",
              label: "Suite",
              icon:  "🏰",
              desc:  "Living area + 1 King",
            },
          ].map((room) => (
            <label key={room.value}
              className="cursor-pointer">
              <input
                type="radio"
                value={room.value}
                defaultChecked={room.value === "standard"}
                {...register("roomType")}
                className="sr-only"
              />
              <div className={`border-2 rounded-xl p-3
                transition-all
                ${watch("roomType") === room.value
                  ? "border-sky-500 bg-sky-50"
                  : "border-gray-200 hover:border-sky-200"
                }`}>
                <span className="text-2xl block mb-1">
                  {room.icon}
                </span>
                <p className="font-semibold text-gray-800
                  text-sm">
                  {room.label}
                </p>
                <p className="text-gray-400 text-xs">
                  {room.desc}
                </p>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Special Requests */}
      <div>
        <label className={labelClass}>
          Special Requests
          <span className="text-gray-300 font-normal ml-1">
            (Optional)
          </span>
        </label>
        <textarea
          {...register("specialRequests")}
          placeholder="Early check-in, high floor,
            non-smoking room, etc."
          rows={3}
          className={`${inputClass} resize-none`}
        />
      </div>
    </div>
  );
}