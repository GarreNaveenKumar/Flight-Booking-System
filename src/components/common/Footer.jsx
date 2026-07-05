// src/components/common/Footer.jsx
import { useState } from "react";
import { Link } from "react-router-dom";

// ─── Data ────────────────────────────────────────────────
const FOOTER_LINKS = [
  {
    heading: "Company",
    links: [
      { label: "About Us",     to: "/about"   },
      { label: "Careers",      to: "/careers" },
      { label: "Press",        to: "/press"   },
      { label: "Blog",         to: "/blog"    },
      { label: "Sitemap",      to: "/sitemap" },
    ],
  },
  {
    heading: "Services",
    links: [
      { label: "Flights",      to: "/flights"  },
      { label: "Hotels",       to: "/hotels"   },
      { label: "Holiday Packages", to: "/packages" },
      { label: "Visa Assistance",  to: "/visa"     },
      { label: "Travel Insurance", to: "/insurance"},
       { label: "Home", to: "/home"},
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Help Center",     to: "/help"     },
      { label: "Contact Us",      to: "/contact"  },
      { label: "Cancellations",   to: "/cancel"   },
      { label: "Refund Policy",   to: "/refund"   },
      { label: "Report an Issue", to: "/report"   },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Terms of Service", to: "/terms"   },
      { label: "Privacy Policy",   to: "/privacy" },
      { label: "Cookie Policy",    to: "/cookies" },
      { label: "Disclaimer",       to: "/disclaimer" },
    ],
  },
];

const SOCIAL_LINKS = [
  {
    label: "Facebook",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1
          1 0 011-1h3z" />
      </svg>
    ),
    href: "https://facebook.com",
    color: "hover:bg-blue-600",
  },
  {
    label: "Twitter",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0
          00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64
          11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0
          00-.08-.83A7.72 7.72 0 0023 3z" />
      </svg>
    ),
    href: "https://twitter.com",
    color: "hover:bg-sky-500",
  },
  {
    label: "Instagram",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"
          fill="none" stroke="currentColor" strokeWidth="2"/>
        <circle cx="12" cy="12" r="4" fill="none"
          stroke="currentColor" strokeWidth="2"/>
        <circle cx="17.5" cy="6.5" r="1.5"/>
      </svg>
    ),
    href: "https://instagram.com",
    color: "hover:bg-pink-600",
  },
  {
    label: "YouTube",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88
          4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0
          00-1.95 1.96A29 29 0 001 12a29 29 0 00.46
          5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20
          12 20s6.88 0 8.59-.46a2.78 2.78 0
          001.95-1.95A29 29 0 0023 12a29 29 0
          00-.46-5.58z"/>
        <polygon fill="white" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/>
      </svg>
    ),
    href: "https://youtube.com",
    color: "hover:bg-red-600",
  },
  {
    label: "LinkedIn",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0
          00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0
          016-6zM2 9h4v12H2z"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ),
    href: "https://linkedin.com",
    color: "hover:bg-blue-700",
  },
];

const PAYMENT_ICONS = [
  { label: "Visa",       text: "VISA",    bg: "bg-blue-600"  },
  { label: "Mastercard", text: "MC",      bg: "bg-red-500"   },
  { label: "Rupay",      text: "RuPay",   bg: "bg-green-600" },
  { label: "UPI",        text: "UPI",     bg: "bg-orange-500"},
  { label: "Paytm",      text: "Paytm",   bg: "bg-sky-500"   },
  { label: "GPay",       text: "GPay",    bg: "bg-gray-700"  },
];

const APP_LINKS = [
  {
    store: "App Store",
    icon:  "🍎",
    sub:   "Download on the",
    href:  "#",
  },
  {
    store: "Google Play",
    icon:  "▶",
    sub:   "Get it on",
    href:  "#",
  },
];

// ─── Newsletter Component ─────────────────────────────────
function FooterNewsletter() {
  const [email,     setEmail]     = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error,     setError]     = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes("@")) {
      setError("Please enter a valid email");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <div className="bg-sky-700 rounded-2xl p-6 mb-10">
      <div className="flex flex-col md:flex-row items-center
        justify-between gap-6">

        {/* Left */}
        <div className="text-center md:text-left">
          <h3 className="text-white font-bold text-lg mb-1">
            ✈ Get Exclusive Travel Deals
          </h3>
          <p className="text-sky-200 text-sm">
            Subscribe for the best offers. No spam, ever.
          </p>
        </div>

        {/* Right — Form */}
        {submitted ? (
          <div className="flex items-center gap-3 bg-sky-600 border
            border-sky-400 rounded-xl px-5 py-3">
            <span className="text-2xl">🎉</span>
            <div>
              <p className="text-white font-semibold text-sm">
                You're subscribed!
              </p>
              <p className="text-sky-200 text-xs">
                Watch your inbox for deals.
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <div className="flex flex-col flex-1 sm:w-72">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="px-4 py-2.5 rounded-xl text-gray-800 text-sm
                  focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              {error && (
                <p className="text-yellow-300 text-xs mt-1">{error}</p>
              )}
            </div>
            <button
              type="submit"
              className="bg-yellow-400 hover:bg-yellow-300 text-gray-900
                font-bold px-6 py-2.5 rounded-xl text-sm transition-all
                active:scale-95 whitespace-nowrap">
              Subscribe →
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

// ─── Main Footer ──────────────────────────────────────────
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-400">

      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-4 pt-14 pb-8">

        {/* Newsletter */}
        <FooterNewsletter />

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-10 mb-12">

          {/* Brand Column — 2 of 6 */}
          <div className="md:col-span-2">

            {/* Logo */}
            <Link to="/"
              className="flex items-center gap-2 text-white
                font-extrabold text-2xl mb-4">
              <span className="text-3xl">✈</span>
              TravelEase
            </Link>

            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Your trusted travel partner for flights, hotels, and
              holiday packages. Explore the world at the best prices
              with 24/7 support.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              {[
                { icon: "📞", text: "1800-123-4567",           sub: "24/7 Toll Free" },
                { icon: "📧", text: "support@travelease.com",  sub: "Email Support"  },
                { icon: "📍", text: "Hyderabad, Telangana, India", sub: "HQ"         },
              ].map((item) => (
                <div key={item.text}
                  className="flex items-center gap-3">
                  <span className="text-xl shrink-0">{item.icon}</span>
                  <div>
                    <p className="text-white text-sm font-medium">
                      {item.text}
                    </p>
                    <p className="text-gray-500 text-xs">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Icons */}
            <div className="flex gap-2 flex-wrap">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className={`w-9 h-9 rounded-xl bg-gray-800 flex
                    items-center justify-center text-gray-400
                    hover:text-white transition-all ${s.color}`}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns — 4 of 6 */}
          <div className="md:col-span-4 grid grid-cols-2
            sm:grid-cols-4 gap-8">
            {FOOTER_LINKS.map((col) => (
              <div key={col.heading}>
                <h4 className="text-white font-semibold text-sm
                  mb-4 uppercase tracking-widest">
                  {col.heading}
                </h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-gray-400 hover:text-sky-400
                          text-sm transition-colors duration-200
                          hover:translate-x-0.5 inline-block">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* App Download + Payment Section */}
        <div className="border-t border-gray-800 pt-8 pb-6
          grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* App Download */}
          <div>
            <h4 className="text-white font-semibold text-sm
              mb-4 uppercase tracking-widest">
              Download Our App
            </h4>
            <div className="flex gap-3">
              {APP_LINKS.map((app) => (
                <a
                  key={app.store}
                  href={app.href}
                  className="flex items-center gap-3 bg-gray-800
                    hover:bg-gray-700 border border-gray-700
                    hover:border-gray-500 rounded-xl px-4 py-3
                    transition-all group">
                  <span className="text-2xl">{app.icon}</span>
                  <div>
                    <p className="text-gray-400 text-xs">
                      {app.sub}
                    </p>
                    <p className="text-white font-semibold text-sm
                      group-hover:text-sky-400 transition-colors">
                      {app.store}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* Ratings */}
            <div className="flex gap-6 mt-4">
              {[
                { store: "App Store",    rating: "4.8", reviews: "12K"  },
                { store: "Play Store",   rating: "4.6", reviews: "24K"  },
              ].map((r) => (
                <div key={r.store}
                  className="flex items-center gap-2">
                  <div>
                    <div className="flex">
                      {"★★★★★".split("").map((s, i) => (
                        <span key={i}
                          className="text-yellow-400 text-xs">
                          {s}
                        </span>
                      ))}
                    </div>
                    <p className="text-gray-500 text-xs">
                      {r.rating} · {r.reviews} reviews · {r.store}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Methods */}
          <div>
            <h4 className="text-white font-semibold text-sm
              mb-4 uppercase tracking-widest">
              Secure Payment Methods
            </h4>
            <div className="flex flex-wrap gap-2 mb-4">
              {PAYMENT_ICONS.map((p) => (
                <div
                  key={p.label}
                  className={`${p.bg} text-white text-xs font-bold
                    px-3 py-1.5 rounded-lg`}>
                  {p.text}
                </div>
              ))}
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-3">
              {[
                { icon: "🔒", text: "256-bit SSL Secure"    },
                { icon: "✅", text: "PCI DSS Certified"     },
                { icon: "🛡️", text: "RBI Compliant"         },
              ].map((badge) => (
                <div key={badge.text}
                  className="flex items-center gap-1.5
                    bg-gray-800 border border-gray-700 rounded-lg
                    px-3 py-2">
                  <span className="text-sm">{badge.icon}</span>
                  <span className="text-gray-300 text-xs font-medium">
                    {badge.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Awards / Partners Strip */}
        <div className="border-t border-gray-800 pt-6 pb-4">
          <p className="text-gray-500 text-xs text-center mb-4
            uppercase tracking-widest">
            Trusted by 50,000+ travelers · Award Winning Platform
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              "🏆 Best Travel App 2024",
              "⭐ Trip Advisor Choice",
              "🥇 NASSCOM Startup Award",
              "✈ IATA Certified Agent",
            ].map((award) => (
              <span
                key={award}
                className="text-xs text-gray-400 bg-gray-800 border
                  border-gray-700 px-4 py-2 rounded-full">
                {award}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-5
          flex flex-col sm:flex-row items-center
          justify-between gap-4">

          {/* Copyright */}
          <p className="text-gray-500 text-sm text-center sm:text-left">
            © {currentYear}{" "}
            <span className="text-white font-medium">TravelEase</span>
            . All rights reserved. Made with ❤️ in India.
          </p>

          {/* Bottom Links */}
          <div className="flex items-center gap-4 flex-wrap
            justify-center">
            {["Privacy", "Terms", "Cookies", "Sitemap"].map(
              (item, i, arr) => (
                <span key={item}
                  className="flex items-center gap-4">
                  <Link
                    to={`/${item.toLowerCase()}`}
                    className="text-gray-500 hover:text-sky-400
                      text-xs transition-colors">
                    {item}
                  </Link>
                  {i < arr.length - 1 && (
                    <span className="text-gray-700">·</span>
                  )}
                </span>
              )
            )}
          </div>

          {/* Back to Top */}
          <button
            onClick={() =>
              window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-1.5 text-xs text-gray-500
              hover:text-sky-400 transition-colors group">
            <span className="w-6 h-6 rounded-lg bg-gray-800
              group-hover:bg-gray-700 flex items-center
              justify-center transition-all">
              ↑
            </span>
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
