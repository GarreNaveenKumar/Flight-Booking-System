// src/components/booking/ContactForm.jsx

const inputClass = `w-full border border-gray-200 rounded-xl px-4 py-3
  text-sm text-gray-700 focus:outline-none focus:ring-2
  focus:ring-sky-400 focus:border-transparent transition-all
  placeholder:text-gray-300`;

const labelClass = "block text-sm font-medium text-gray-600 mb-1.5";
const errorClass = "text-red-400 text-xs mt-1 flex items-center gap-1";

export default function ContactForm({ register, errors }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100
      shadow-sm p-6 mb-5">

      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center
          justify-center text-xl">
          📞
        </div>
        <div>
          <h2 className="font-bold text-gray-800 text-lg">
            Contact Information
          </h2>
          <p className="text-gray-400 text-sm">
            Booking confirmation will be sent here
          </p>
        </div>
      </div>

      {/* Email & Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">

        <div>
          <label className={labelClass}>Email Address</label>
          <input
            type="email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Enter a valid email",
              },
            })}
            placeholder="Enter Your Email...."
            className={inputClass}
          />
          {errors.email && (
            <p className={errorClass}>⚠ {errors.email.message}</p>
          )}
        </div>

        <div>
          <label className={labelClass}>Phone Number</label>
          <div className="flex gap-2">
            <select className="border border-gray-200 rounded-xl px-3
              text-sm text-gray-600 focus:outline-none focus:ring-2
              focus:ring-sky-400 bg-white">
              <option>+91</option>
              <option>+1</option>
              <option>+44</option>
              <option>+61</option>
            </select>
            <input
              type="tel"
              {...register("phone", {
                required: "Phone is required",
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "Enter valid 10-digit number",
                },
              })}
              placeholder="Enter Your Phone Number..."
              className={`${inputClass} flex-1`}
            />
          </div>
          {errors.phone && (
            <p className={errorClass}>⚠ {errors.phone.message}</p>
          )}
        </div>
      </div>

      {/* Address */}
      <div className="mb-4">
        <label className={labelClass}>Address</label>
        <input
          {...register("address", { required: "Address is required" })}
          placeholder="123, Street Name, City"
          className={inputClass}
        />
        {errors.address && (
          <p className={errorClass}>⚠ {errors.address.message}</p>
        )}
      </div>

      {/* City, State, Pincode */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">

        <div>
          <label className={labelClass}>City</label>
          <input
            {...register("city", { required: "Required" })}
            placeholder="Hyderabad"
            className={inputClass}
          />
          {errors.city && (
            <p className={errorClass}>⚠ {errors.city.message}</p>
          )}
        </div>

        <div>
          <label className={labelClass}>State</label>
          <input
            {...register("state", { required: "Required" })}
            placeholder="Telangana"
            className={inputClass}
          />
          {errors.state && (
            <p className={errorClass}>⚠ {errors.state.message}</p>
          )}
        </div>

        <div>
          <label className={labelClass}>Pincode</label>
          <input
            {...register("pincode", {
              required: "Required",
              pattern: {
                value: /^[0-9]{6}$/,
                message: "Enter 6-digit pincode",
              },
            })}
            placeholder="500001"
            className={inputClass}
          />
          {errors.pincode && (
            <p className={errorClass}>⚠ {errors.pincode.message}</p>
          )}
        </div>
      </div>

      {/* GST (Optional) */}
      <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
        <label className="flex items-center gap-2 cursor-pointer mb-3">
          <input type="checkbox"
            {...register("hasGST")}
            className="accent-sky-500 w-4 h-4"
          />
          <span className="text-sm font-medium text-gray-700">
            I have a GST number (for business travel)
          </span>
        </label>
        <input
          {...register("gstNumber")}
          placeholder="22AAAAA0000A1Z5"
          className={`${inputClass} bg-white`}
        />
      </div>

    </div>
  );
}