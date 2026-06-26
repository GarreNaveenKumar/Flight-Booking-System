// src/components/home/Newsletter.jsx
import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-sky-600 to-blue-800">
      <div className="max-w-3xl mx-auto text-center text-white">

        <p className="text-sky-200 uppercase tracking-widest text-sm mb-3">
          Stay Updated
        </p>
        <h2 className="text-4xl font-bold mb-4">
          Get Exclusive Travel Deals
        </h2>
        <p className="text-sky-100 mb-10 text-lg">
          Subscribe and get the best flight & hotel deals delivered
          straight to your inbox. No spam, ever.
        </p>

        {submitted ? (
          <div className="bg-white/10 border border-white/30 rounded-2xl
            px-8 py-6 inline-block">
            <p className="text-2xl mb-2">🎉</p>
            <p className="font-semibold text-lg">You're subscribed!</p>
            <p className="text-sky-200 text-sm mt-1">
              Watch your inbox for amazing deals.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="flex-1 px-5 py-4 rounded-xl text-gray-800
                focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <button
              type="submit"
              className="bg-yellow-400 hover:bg-yellow-300 text-gray-900
                font-bold px-8 py-4 rounded-xl transition-all active:scale-95
                whitespace-nowrap">
              Subscribe →
            </button>
          </form>
        )}

        <p className="text-sky-300 text-sm mt-5">
          🔒 No spam. Unsubscribe anytime. 50,000+ subscribers trust us.
        </p>
      </div>
    </section>
  );
}