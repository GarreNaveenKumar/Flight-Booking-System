// src/pages/SignInPage.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import SignInForm from "../components/auth/SignInForm";
import SignUpForm from "../components/auth/SignUpForm";

const TRAVEL_FEATURES = [
  {
    icon:  "✈",
    title: "500+ Airlines",
    desc:  "Compare & book from hundreds of airlines worldwide",
  },
  {
    icon:  "🏨",
    title: "1M+ Hotels",
    desc:  "Best rates on hotels across 200+ destinations",
  },
  {
    icon:  "💰",
    title: "Price Guarantee",
    desc:  "Find a lower price? We'll match it + give extra 10% off",
  },
  {
    icon:  "🎧",
    title: "24/7 Support",
    desc:  "Our travel experts are always here to help you",
  },
];

const TESTIMONIALS = [
  {
    text:   "Saved ₹8,000 on my Dubai trip. Amazing platform!",
    name:   "Priya S.",
    avatar: "PS",
    stars:  5,
  },
  {
    text:   "Booked 3 family trips. Always best prices.",
    name:   "Rahul M.",
    avatar: "RM",
    stars:  5,
  },
  {
    text:   "Customer support is incredible. 10/10!",
    name:   "Ananya K.",
    avatar: "AK",
    stars:  5,
  },
];

export default function SignInPage() {
  const [mode, setMode] = useState("signin"); // signin | signup

  return (
    <div className="min-h-screen flex">

      {/* ── Left Panel — Branding ─────────────────────── */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br
        from-sky-600 via-blue-700 to-indigo-800 flex-col
        justify-between p-12 relative overflow-hidden">

        {/* Background circles */}
        <div className="absolute -top-20 -right-20 w-80 h-80
          rounded-full bg-white/5" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96
          rounded-full bg-white/5" />
        <div className="absolute top-1/2 right-0 w-48 h-48
          rounded-full bg-white/5" />

        {/* Top — Logo */}
        <div className="relative z-10">
          <Link to="/"
            className="flex items-center gap-3 text-white
              font-extrabold text-2xl mb-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur
              rounded-2xl flex items-center justify-center text-2xl">
              ✈
            </div>
            TravelEase
          </Link>
          <p className="text-sky-200 text-sm">
            Your trusted travel companion
          </p>
        </div>

        {/* Middle — Headline */}
        <div className="relative z-10">
          <h1 className="text-5xl font-extrabold text-white
            leading-tight mb-4">
            Explore the<br />
            <span className="text-yellow-300">World</span><br />
            with Ease
          </h1>
          <p className="text-sky-100 text-lg mb-10">
            Book flights and hotels at the best prices.
            Trusted by 50,000+ happy travelers.
          </p>

          {/* Features */}
          <div className="grid grid-cols-2 gap-4 mb-10">
            {TRAVEL_FEATURES.map((f) => (
              <div key={f.title}
                className="bg-white/10 backdrop-blur-sm border
                  border-white/20 rounded-2xl p-4">
                <span className="text-2xl block mb-2">{f.icon}</span>
                <p className="text-white font-semibold text-sm mb-1">
                  {f.title}
                </p>
                <p className="text-sky-200 text-xs leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Testimonials */}
          <div className="space-y-3">
            {TESTIMONIALS.map((t) => (
              <div key={t.name}
                className="flex items-center gap-3
                  bg-white/10 backdrop-blur border
                  border-white/20 rounded-2xl px-4 py-3">
                <div className="w-9 h-9 rounded-full bg-sky-400
                  text-white flex items-center justify-center
                  font-bold text-xs shrink-0">
                  {t.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-xs leading-relaxed
                    truncate">
                    "{t.text}"
                  </p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className="text-yellow-300 text-xs">
                      {"★".repeat(t.stars)}
                    </span>
                    <span className="text-sky-300 text-xs">
                      — {t.name}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom — Stats */}
        <div className="relative z-10 grid grid-cols-3 gap-4
          border-t border-white/20 pt-6">
          {[
            { value: "50K+", label: "Happy Travelers" },
            { value: "200+", label: "Destinations"    },
            { value: "98%",  label: "Satisfaction"    },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-extrabold text-white">
                {s.value}
              </p>
              <p className="text-sky-200 text-xs mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Right Panel — Form ────────────────────────── */}
      <div className="w-full lg:w-1/2 flex flex-col
        bg-white overflow-y-auto">

        {/* Mobile Logo */}
        <div className="lg:hidden bg-gradient-to-r from-sky-600
          to-blue-700 px-6 py-5">
          <Link to="/"
            className="flex items-center gap-2 text-white
              font-extrabold text-xl">
            <span className="text-2xl">✈</span> TravelEase
          </Link>
        </div>

        {/* Tab Toggle */}
        <div className="px-6 sm:px-10 pt-8">
          <div className="flex bg-gray-100 rounded-2xl p-1 mb-8">
            <button
              onClick={() => setMode("signin")}
              className={`flex-1 py-3 rounded-xl text-sm font-semibold
                transition-all
                ${mode === "signin"
                  ? "bg-white text-gray-800 shadow-sm"
                  : "text-gray-400 hover:text-gray-600"
                }`}>
              Sign In
            </button>
            <button
              onClick={() => setMode("signup")}
              className={`flex-1 py-3 rounded-xl text-sm font-semibold
                transition-all
                ${mode === "signup"
                  ? "bg-white text-gray-800 shadow-sm"
                  : "text-gray-400 hover:text-gray-600"
                }`}>
              Create Account
            </button>
          </div>
        </div>

        {/* Form Area */}
        <div className="flex-1 px-6 sm:px-10 pb-10">
          {mode === "signin" ? (
            <SignInForm onSwitch={() => setMode("signup")} />
          ) : (
            <SignUpForm onSwitch={() => setMode("signin")} />
          )}
        </div>

        {/* Bottom note */}
        <div className="px-6 sm:px-10 pb-6 text-center">
          <p className="text-gray-300 text-xs">
            By continuing you agree to our{" "}
            <span className="text-sky-400 cursor-pointer
              hover:underline">
              Terms
            </span>{" "}
            and{" "}
            <span className="text-sky-400 cursor-pointer
              hover:underline">
              Privacy Policy
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}