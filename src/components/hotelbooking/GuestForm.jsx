// src/components/hotelbooking/GuestForm.jsx

const inputClass = `w-full border border-gray-200
  rounded-xl px-4 py-3 text-sm text-gray-700
  focus:outline-none focus:ring-2 focus:ring-sky-400
  focus:border-transparent transition-all
  placeholder:text-gray-300`;

const labelClass =
  "block text-sm font-medium text-gray-600 mb-1.5";

const errorClass =
  "text-red-400 text-xs mt-1.5 flex items-center gap-1";

export default function GuestForm({ register, errors }) {
  return (
    <div className="bg-white rounded-2xl border
      border-gray-100 shadow-sm p-6 mb-5">

      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-green-50
          flex items-center justify-center text-xl">
          👤
        </div>
        <div>
          <h2 className="font-bold text-gray-800 text-lg">
            Guest Information
          </h2>
          <p className="text-gray-400 text-sm">
            Primary guest details for check-in
          </p>
        </div>
      </div>

      {/* Name */}
      <div className="grid grid-cols-1 sm:grid-cols-3
        gap-4 mb-4">

        <div>
          <label className={labelClass}>Title</label>
          <select
            {...register("guestTitle", {
              required: "Required",
            })}
            className={inputClass}>
            <option value="">Select</option>
            <option value="Mr">Mr</option>
            <option value="Mrs">Mrs</option>
            <option value="Ms">Ms</option>
            <option value="Dr">Dr</option>
          </select>
          {errors.guestTitle && (
            <p className={errorClass}>
              ⚠ {errors.guestTitle.message}
            </p>
          )}
        </div>

        <div>
          <label className={labelClass}>First Name</label>
          <input
            {...register("guestFirstName", {
              required: "First name is required",
              minLength: { value: 2, message: "Min 2 chars" },
              pattern: {
                value:   /^[A-Za-z\s]+$/,
                message: "Letters only",
              },
            })}
            placeholder="enter your first name... "
            className={inputClass}
          />
          {errors.guestFirstName && (
            <p className={errorClass}>
              ⚠ {errors.guestFirstName.message}
            </p>
          )}
        </div>

        <div>
          <label className={labelClass}>Last Name</label>
          <input
            {...register("guestLastName", {
              required: "Last name is required",
              minLength: { value: 2, message: "Min 2 chars" },
            })}
            placeholder="enter your last name..."
            className={inputClass}
          />
          {errors.guestLastName && (
            <p className={errorClass}>
              ⚠ {errors.guestLastName.message}
            </p>
          )}
        </div>
      </div>

      {/* Email & Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2
        gap-4 mb-4">

        <div>
          <label className={labelClass}>Email Address</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2
              -translate-y-1/2 text-gray-300 text-sm">
              📧
            </span>
            <input
              {...register("guestEmail", {
                required: "Email is required",
                pattern: {
                  value:
                    /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Enter valid email",
                },
              })}
              placeholder="enter your personal email..."
              className={`${inputClass} pl-11`}
            />
          </div>
          {errors.guestEmail && (
            <p className={errorClass}>
              ⚠ {errors.guestEmail.message}
            </p>
          )}
        </div>

        <div>
          <label className={labelClass}>Phone Number</label>
          <div className="flex gap-2">
            <select className="border border-gray-200
              rounded-xl px-3 text-sm text-gray-600
              focus:outline-none focus:ring-2
              focus:ring-sky-400 bg-white shrink-0">
              <option>+91</option>
              <option>+1</option>
              <option>+44</option>
            </select>
            <input
              {...register("guestPhone", {
                required: "Phone is required",
                pattern: {
                  value:   /^[0-9]{10}$/,
                  message: "Enter 10-digit number",
                },
              })}
              placeholder="enter your phone number"
              className={`${inputClass} flex-1`}
            />
          </div>
          {errors.guestPhone && (
            <p className={errorClass}>
              ⚠ {errors.guestPhone.message}
            </p>
          )}
        </div>
      </div>

      {/* ID Proof */}
      <div className="grid grid-cols-1 sm:grid-cols-2
        gap-4 mb-4">

        <div>
          <label className={labelClass}>ID Proof Type</label>
          <select
            {...register("idType", {
              required: "Required",
            })}
            className={inputClass}>
            <option value="">Select ID Type</option>
            <option value="aadhaar">Aadhaar Card</option>
            <option value="pan">PAN Card</option>
            <option value="passport">Passport</option>
            <option value="driving">Driving License</option>
            <option value="voter">Voter ID</option>
          </select>
          {errors.idType && (
            <p className={errorClass}>
              ⚠ {errors.idType.message}
            </p>
          )}
        </div>

        <div>
          <label className={labelClass}>ID Number</label>
          <input
            {...register("idNumber", {
              required: "ID number is required",
            })}
            placeholder="Enter ID number"
            className={inputClass}
          />
          {errors.idNumber && (
            <p className={errorClass}>
              ⚠ {errors.idNumber.message}
            </p>
          )}
        </div>
      </div>

      {/* Address */}
      <div className="mb-4">
        <label className={labelClass}>Home Address</label>
        <input
          {...register("guestAddress", {
            required: "Address is required",
          })}
          placeholder=" Street Name, City"
          className={inputClass}
        />
        {errors.guestAddress && (
          <p className={errorClass}>
            ⚠ {errors.guestAddress.message}
          </p>
        )}
      </div>

      {/* City State Pincode */}
      <div className="grid grid-cols-1 sm:grid-cols-3
        gap-4">

        <div>
          <label className={labelClass}>City</label>
          <input
            {...register("guestCity", {
              required: "Required",
            })}
            placeholder=""
            className={inputClass}
          />
          {errors.guestCity && (
            <p className={errorClass}>
              ⚠ {errors.guestCity.message}
            </p>
          )}
        </div>

        <div>
          <label className={labelClass}>State</label>
          <input
            {...register("guestState", {
              required: "Required",
            })}
            placeholder=""
            className={inputClass}
          />
          {errors.guestState && (
            <p className={errorClass}>
              ⚠ {errors.guestState.message}
            </p>
          )}
        </div>

        <div>
          <label className={labelClass}>Pincode</label>
          <input
            {...register("guestPincode", {
              required: "Required",
              pattern: {
                value:   /^[0-9]{6}$/,
                message: "6-digit pincode",
              },
            })}
            placeholder="enter 6 digit number"
            className={inputClass}
          />
          {errors.guestPincode && (
            <p className={errorClass}>
              ⚠ {errors.guestPincode.message}
            </p>
          )}
        </div>
      </div>

      {/* GST */}
      <div className="mt-4 bg-gray-50 rounded-xl p-4
        border border-gray-100">
        <label className="flex items-center gap-2
          cursor-pointer mb-3">
          <input
            type="checkbox"
            {...register("hasGST")}
            className="accent-sky-500 w-4 h-4"
          />
          <span className="text-sm font-medium text-gray-700">
            Add GST details (for business travel)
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