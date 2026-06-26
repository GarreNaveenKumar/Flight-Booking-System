// src/components/auth/ForgotPassword.jsx
import { useState } from "react";
import { useForm } from "react-hook-form";

export default function ForgotPassword({ onBack }) {
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Reset email sent to:", data.email);
    setSent(true);
  };

  const inputClass = `w-full border border-gray-200 rounded-xl
    px-4 py-3 text-sm text-gray-700 focus:outline-none
    focus:ring-2 focus:ring-sky-400 focus:border-transparent
    transition-all placeholder:text-gray-300`;

  return (
    <div>
      {!sent ? (
        <>
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-sky-50 rounded-2xl flex
              items-center justify-center text-4xl mx-auto mb-4">
              🔐
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Forgot Password?
            </h2>
            <p className="text-gray-400 text-sm">
              Enter your email and we'll send you a reset link
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)}
            className="space-y-4">
            <div>
              <label className="block text-sm font-medium
                text-gray-600 mb-1.5">
                Email Address
              </label>
              <input
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Enter a valid email",
                  },
                })}
                placeholder="john@example.com"
                className={inputClass}
              />
              {errors.email && (
                <p className="text-red-400 text-xs mt-1">
                  ⚠ {errors.email.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-sky-500 hover:bg-sky-600
                text-white font-bold py-3.5 rounded-xl
                transition-all active:scale-95">
              Send Reset Link 📧
            </button>
          </form>

          <button
            onClick={onBack}
            className="w-full mt-4 text-sm text-gray-400
              hover:text-gray-600 transition-colors">
            ← Back to Sign In
          </button>
        </>
      ) : (
        /* Success State */
        <div className="text-center py-8">
          <div className="w-20 h-20 bg-green-50 rounded-full flex
            items-center justify-center text-5xl mx-auto mb-5">
            📬
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">
            Check Your Email
          </h3>
          <p className="text-gray-400 text-sm mb-6">
            We've sent a password reset link to your email.
            It may take a few minutes to arrive.
          </p>
          <div className="bg-sky-50 border border-sky-100
            rounded-2xl p-5 mb-6">
            <p className="text-sky-600 text-sm">
              Didn't receive the email? Check your spam folder
              or try again.
            </p>
          </div>
          <button
            onClick={onBack}
            className="w-full bg-sky-500 hover:bg-sky-600
              text-white font-bold py-3.5 rounded-xl
              transition-all active:scale-95">
            Back to Sign In
          </button>
        </div>
      )}
    </div>
  );
}