// src/components/booking/PassengerForm.jsx

const inputClass = `w-full border border-gray-200 rounded-xl px-4 py-3
  text-sm text-gray-700 focus:outline-none focus:ring-2
  focus:ring-sky-400 focus:border-transparent transition-all
  placeholder:text-gray-300`;

const labelClass = "block text-sm font-medium text-gray-600 mb-1.5";

const errorClass = "text-red-400 text-xs mt-1 flex items-center gap-1";

export default function PassengerForm({ register, errors }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100
      shadow-sm p-6 mb-5">

      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center
          justify-center text-xl">
          👤
        </div>
        <div>
          <h2 className="font-bold text-gray-800 text-lg">
            Passenger Details
          </h2>
          <p className="text-gray-400 text-sm">
            Enter details as per government ID
          </p>
        </div>
      </div>

      {/* Passenger Type Selector */}
      <div className="flex gap-3 mb-6">
        {["Adult", "Child", "Infant"].map((type) => (
          <label key={type}
            className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              value={type}
              defaultChecked={type === "Adult"}
              {...register("passengerType")}
              className="accent-sky-500"
            />
            <span className="text-sm text-gray-600">{type}</span>
          </label>
        ))}
      </div>

      {/* Name Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">

        {/* Title */}
        <div>
          <label className={labelClass}>Title</label>
          <select
            {...register("title", { required: "Required" })}
            className={inputClass}>
            <option value="">Select</option>
            <option value="Mr">Mr</option>
            <option value="Mrs">Mrs</option>
            <option value="Ms">Ms</option>
            <option value="Dr">Dr</option>
          </select>
          {errors.title && (
            <p className={errorClass}>⚠ {errors.title.message}</p>
          )}
        </div>

        {/* First Name */}
        <div>
          <label className={labelClass}>First Name</label>
          <input
            {...register("firstName", {
              required: "First name is required",
              minLength: { value: 2, message: "Min 2 characters" },
              pattern: {
                value: /^[A-Za-z\s]+$/,
                 message: "Letters only",
                
              },
            })}
            placeholder="Enter First Name..."
            className={inputClass}
          />
          {errors.firstName && (
            <p className={errorClass}>⚠ {errors.firstName.message}</p>
          )}
        </div>

        {/* Last Name */}
        <div>
          <label className={labelClass}>Last Name</label>
          <input
            {...register("lastName", {
              required: "Last name is required",
              minLength: { value: 2, message: "Min 2 characters" },
            })}
            placeholder="Enter Last Name..."
            className={inputClass}
          />
          {errors.lastName && (
            <p className={errorClass}>⚠ {errors.lastName.message}</p>
          )}
        </div>
      </div>

      {/* DOB & Gender */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">

        <div>
          <label className={labelClass}>Date of Birth</label>
          <input
            type="date"
            {...register("dob", { required: "Date of birth required" })}
            className={inputClass}
          />
          {errors.dob && (
            <p className={errorClass}>⚠ {errors.dob.message}</p>
          )}
        </div>

        <div>
          <label className={labelClass}>Gender</label>
          <select
            {...register("gender", { required: "Required" })}
            className={inputClass}>
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
          {errors.gender && (
            <p className={errorClass}>⚠ {errors.gender.message}</p>
          )}
        </div>
      </div>

      {/* Nationality & Passport */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

        <div>
          <label className={labelClass}>Nationality</label>
          <select
            {...register("nationality", { required: "Required" })}
            className={inputClass}>
            <option value="">Select Country</option>
            <option value="IN">India</option>
            <option value="US">United States</option>
            <option value="UK">United Kingdom</option>
            <option value="AU">Australia</option>
            <option value="CA">Canada</option>
          </select>
          {errors.nationality && (
            <p className={errorClass}>⚠ {errors.nationality.message}</p>
          )}
        </div>

        <div>
          <label className={labelClass}>
            Passport Number
            <span className="text-gray-300 font-normal ml-1">
              (International flights)
            </span>
          </label>
          <input
            {...register("passport")}
            placeholder=""
            className={inputClass}
          />
        </div>
      </div>

      {/* Seat Preference */}
      <div className="mt-4">
        <label className={labelClass}>Seat Preference</label>
        <div className="flex gap-3">
          {["Window", "Middle", "Aisle"].map((seat) => (
            <label key={seat}
              className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                value={seat}
                defaultChecked={seat === "Window"}
                {...register("seatPreference")}
                className="accent-sky-500"
              />
              <span className="text-sm text-gray-600">
                {seat === "Window" ? "🪟" : seat === "Middle" ? "💺" : "🚶"}
                {" "}{seat}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Meal Preference */}
      <div className="mt-4">
        <label className={labelClass}>Meal Preference</label>
        <select
          {...register("meal")}
          className={inputClass}>
          <option value="regular">Regular Meal</option>
          <option value="veg">Vegetarian</option>
          <option value="vegan">Vegan</option>
          <option value="jain">Jain Meal</option>
          <option value="halal">Halal</option>
          <option value="none">No Meal</option>
        </select>
      </div>
    </div>
  );
}