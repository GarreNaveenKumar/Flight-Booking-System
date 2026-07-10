// src/components/auth/SignInForm.jsx
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import SocialLogin    from "./SocialLogin";
import ForgotPassword from "./ForgotPassword";

const inputClass = `w-full border border-gray-200 rounded-xl
  px-4 py-3 text-sm text-gray-700 focus:outline-none
  focus:ring-2 focus:ring-sky-400 focus:border-transparent
  transition-all placeholder:text-gray-300`;

const labelClass =
  "block text-sm font-medium text-gray-600 mb-1.5";

const errorClass =
  "text-red-400 text-xs mt-1.5 flex items-center gap-1";

export default function SignInForm({ onSwitch }) {
  const [showPassword,  setShowPassword]  = useState(false);
  const [showForgot,    setShowForgot]    = useState(false);
  const [isLoading,     setIsLoading]     = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));
    console.log("Sign in data:", data);
    setIsLoading(false);
    navigate("/home");
  };

  if (showForgot) {
    return <ForgotPassword onBack={() => setShowForgot(false)} />;
  }

  return (
    <div>
      {/* Header */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-gradient-to-br from-sky-400
          to-blue-600 rounded-2xl flex items-center justify-center
          text-4xl mx-auto mb-4 shadow-lg shadow-sky-200">
          ✈
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-1">
          Welcome Back!
        </h2>
        <p className="text-gray-400 text-sm">
          Sign in to access your bookings and travel deals
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)}
        className="space-y-4">

        {/* Email */}
        <div>
          <label className={labelClass}>Email Address</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2
              text-gray-300 text-base">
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
              placeholder="Enter your email"
              className={`${inputClass} pl-11`}
            />
          </div>
          {errors.email && (
            <p className={errorClass}>⚠ {errors.email.message}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className={labelClass} style={{ margin: 0 }}>
              Password
            </label>
            <button
              type="button"
              onClick={() => setShowForgot(true)}
              className="text-xs text-sky-500 hover:underline
                font-medium">
              Forgot Password?
            </button>
          </div>
          <div className="relative">
            <span className="absolute left-4 top-1/2
              -translate-y-1/2 text-gray-300 text-base">
              🔒
            </span>
            <input
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value:   6,
                  message: "Minimum 6 characters",
                },
              })}
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              className={`${inputClass} pl-11 pr-11`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2
                text-gray-400 hover:text-gray-600 text-sm">
              {showPassword ? "🙈" : "👁"}
            </button>
          </div>
          {errors.password && (
            <p className={errorClass}>⚠ {errors.password.message}</p>
          )}
        </div>

        {/* Remember Me */}
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              {...register("remember")}
              className="w-4 h-4 accent-sky-500 rounded"
            />
            <span className="text-sm text-gray-500">
              Remember me for 30 days
            </span>
          </label>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-sky-500 hover:bg-sky-600
            disabled:bg-sky-300 text-white font-bold py-3.5
            rounded-xl transition-all active:scale-95
            flex items-center justify-center gap-2">
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30
                border-t-white rounded-full animate-spin" />
              Signing in...
            </>
          ) : (
            "Sign In →"
          )}
        </button>
      </form>

      {/* Social Login */}
      <SocialLogin mode="signin" />

      {/* Switch to Sign Up */}
      <p className="text-center text-sm text-gray-400 mt-6">
        Don't have an account?{" "}
        <button
          onClick={onSwitch}
          className="text-sky-500 font-semibold hover:underline">
          Create Account
        </button>
      </p>
    </div>
  );
}