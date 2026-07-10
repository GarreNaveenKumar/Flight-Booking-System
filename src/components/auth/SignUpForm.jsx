// src/components/auth/SignUpForm.jsx
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import SocialLogin from "./SocialLogin";

const inputClass = `w-full border border-gray-200 rounded-xl
  px-4 py-3 text-sm text-gray-700 focus:outline-none
  focus:ring-2 focus:ring-sky-400 focus:border-transparent
  transition-all placeholder:text-gray-300`;

const labelClass =
  "block text-sm font-medium text-gray-600 mb-1.5";

const errorClass =
  "text-red-400 text-xs mt-1.5 flex items-center gap-1";

function PasswordStrength({ password }) {
  const getStrength = () => {
    if (!password) return 0;
    let s = 0;
    if (password.length >= 6)                    s++;
    if (password.length >= 10)                   s++;
    if (/[A-Z]/.test(password))                  s++;
    if (/[0-9]/.test(password))                  s++;
    if (/[^A-Za-z0-9]/.test(password))           s++;
    return s;
  };

  const strength = getStrength();

  const labels = ["", "Very Weak", "Weak", "Fair", "Strong", "Very Strong"];
  const colors = [
    "",
    "bg-red-400",
    "bg-orange-400",
    "bg-yellow-400",
    "bg-green-400",
    "bg-emerald-500",
  ];
  const textColors = [
    "",
    "text-red-400",
    "text-orange-400",
    "text-yellow-500",
    "text-green-500",
    "text-emerald-500",
  ];

  if (!password) return null;

  return (
    <div className="mt-2">
      <div className="flex gap-1 mb-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-all
              ${i <= strength ? colors[strength] : "bg-gray-100"}`}
          />
        ))}
      </div>
      <p className={`text-xs font-medium ${textColors[strength]}`}>
        {labels[strength]}
      </p>
    </div>
  );
}

export default function SignUpForm({ onSwitch }) {
  const [showPassword,  setShowPassword]  = useState(false);
  const [showConfirm,   setShowConfirm]   = useState(false);
  const [isLoading,     setIsLoading]     = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const password = watch("password", "");

  const onSubmit = async (data) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    console.log("Sign up data:", data);
    setIsLoading(false);
    navigate("/home");
  };

  return (
    <div>
      {/* Header */}
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-gradient-to-br from-green-400
          to-emerald-600 rounded-2xl flex items-center
          justify-center text-4xl mx-auto mb-4
          shadow-lg shadow-green-200">
          🌍
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-1">
          Create Account
        </h2>
        <p className="text-gray-400 text-sm">
          Join 50,000+ travelers using TravelEase
        </p>
      </div>

      {/* Perks */}
      <div className="grid grid-cols-3 gap-2 mb-6">
        {[
          { icon: "🎫", text: "Instant Booking"  },
          { icon: "💰", text: "Exclusive Deals"  },
          { icon: "🎧", text: "24/7 Support"     },
        ].map((p) => (
          <div key={p.text}
            className="bg-sky-50 border border-sky-100 rounded-xl
              py-3 px-2 text-center">
            <span className="text-xl block mb-1">{p.icon}</span>
            <span className="text-xs text-sky-600 font-medium">
              {p.text}
            </span>
          </div>
        ))}
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)}
        className="space-y-4">

        {/* Full Name Row */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass}>First Name</label>
            <input
              {...register("firstName", {
                required: "Required",
                minLength: { value: 2, message: "Min 2 chars" },
                pattern: {
                  value:   /^[A-Za-z\s]+$/,
                  
                },
              })}
              placeholder="enter your first name"
              className={inputClass}
            />
            {errors.firstName && (
              <p className={errorClass}>
                ⚠ {errors.firstName.message}
              </p>
            )}
          </div>
          <div>
            <label className={labelClass}>Last Name</label>
            <input
              {...register("lastName", {
                required: "Required",
                minLength: { value: 2, message: "Min 2 chars" },
              })}
              placeholder="enter your last name"
              className={inputClass}
            />
            {errors.lastName && (
              <p className={errorClass}>
                ⚠ {errors.lastName.message}
              </p>
            )}
          </div>
        </div>

        {/* Email */}
        <div>
          <label className={labelClass}>Email Address</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2
              -translate-y-1/2 text-gray-300">
              📧
            </span>
            <input
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Enter a valid email",
                },
              })}
              placeholder="enter your mail"
              className={`${inputClass} pl-11`}
            />
          </div>
          {errors.email && (
            <p className={errorClass}>⚠ {errors.email.message}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className={labelClass}>Phone Number</label>
          <div className="flex gap-2">
            <select className="border border-gray-200 rounded-xl
              px-3 text-sm text-gray-600 focus:outline-none
              focus:ring-2 focus:ring-sky-400 bg-white">
              <option>+91</option>
              <option>+1</option>
              <option>+44</option>
            </select>
            <input
              {...register("phone", {
                required: "Phone is required",
                pattern: {
                  value:   /^[0-9]{10}$/,
                  message: "Enter 10-digit number",
                },
              })}
              placeholder="9876543210"
              className={`${inputClass} flex-1`}
            />
          </div>
          {errors.phone && (
            <p className={errorClass}>⚠ {errors.phone.message}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <label className={labelClass}>Password</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2
              -translate-y-1/2 text-gray-300">
              🔒
            </span>
            <input
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value:   8,
                  message: "Minimum 8 characters",
                },
              })}
              type={showPassword ? "text" : "password"}
              placeholder="Min 8 characters"
              className={`${inputClass} pl-11 pr-11`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2
                -translate-y-1/2 text-gray-400
                hover:text-gray-600">
              {showPassword ? "🙈" : "👁"}
            </button>
          </div>
          <PasswordStrength password={password} />
          {errors.password && (
            <p className={errorClass}>⚠ {errors.password.message}</p>
          )}
        </div>

        {/* Confirm Password */}
        <div>
          <label className={labelClass}>Confirm Password</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2
              -translate-y-1/2 text-gray-300">
              🔒
            </span>
            <input
              {...register("confirmPassword", {
                required: "Please confirm your password",
                validate: (val) =>
                  val === password || "Passwords do not match",
              })}
              type={showConfirm ? "text" : "password"}
              placeholder="Repeat your password"
              className={`${inputClass} pl-11 pr-11`}
            />
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="absolute right-4 top-1/2
                -translate-y-1/2 text-gray-400
                hover:text-gray-600">
              {showConfirm ? "🙈" : "👁"}
            </button>
          </div>
          {errors.confirmPassword && (
            <p className={errorClass}>
              ⚠ {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {/* Terms */}
        <div>
          <label className="flex items-start gap-2 cursor-pointer">
            <input
              type="checkbox"
              {...register("terms", {
                required: "You must accept the terms",
              })}
              className="w-4 h-4 accent-sky-500 mt-0.5 shrink-0"
            />
            <span className="text-sm text-gray-500 leading-relaxed">
              I agree to the{" "}
              <span className="text-sky-500 hover:underline cursor-pointer">
                Terms of Service
              </span>{" "}
              and{" "}
              <span className="text-sky-500 hover:underline cursor-pointer">
                Privacy Policy
              </span>
            </span>
          </label>
          {errors.terms && (
            <p className={errorClass}>⚠ {errors.terms.message}</p>
          )}
        </div>

        {/* Newsletter opt-in */}
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            {...register("newsletter")}
            defaultChecked
            className="w-4 h-4 accent-sky-500"
          />
          <span className="text-sm text-gray-400">
            Send me exclusive travel deals and offers 🎁
          </span>
        </label>

        {/* Submit */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-green-500 hover:bg-green-600
            disabled:bg-green-300 text-white font-bold py-3.5
            rounded-xl transition-all active:scale-95
            flex items-center justify-center gap-2 mt-2">
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30
                border-t-white rounded-full animate-spin" />
              Creating Account...
            </>
          ) : (
            "Create My Account 🚀"
          )}
        </button>
      </form>

      {/* Social */}
      <SocialLogin mode="signup" />

      {/* Switch to Sign In */}
      <p className="text-center text-sm text-gray-400 mt-4">
        Already have an account?{" "}
        <button
          onClick={onSwitch}
          className="text-sky-500 font-semibold hover:underline">
          Sign In
        </button>
      </p>
    </div>
  );
}