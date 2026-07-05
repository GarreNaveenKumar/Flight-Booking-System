// src/components/home/Hero.jsx
import { useState } from "react";
import SearchBar from "./SearchBar";

// Static local background image — place this file in src/assets/images/
import heroBg from "../../assets/images/hero-travel-bg.svg";

export default function Hero() {
  const [activeTab, setActiveTab] = useState("flights");

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroBg})`,
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 w-full max-w-5xl mx-auto">

        <p className="text-sky-300 uppercase tracking-widest text-sm mb-3">
          Your Journey Starts Here
        </p>

        <h1 className="text-5xl md:text-7xl font-extrabold mb-4 leading-tight">
          Explore the <span className="text-yellow-400">World</span>
        </h1>

        <p className="text-gray-200 text-lg mb-10">
          Find best flights, hotels and travel packages at lowest prices
        </p>

        {/* Search Box */}
        <div className="bg-white rounded-2xl shadow-2xl p-6 text-left">

          {/* Tabs */}
          <div className="flex gap-2 mb-6">
            {["flights", "hotels"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-full font-medium capitalize text-sm transition-all
                  ${activeTab === tab
                    ? "bg-sky-500 text-white"
                    : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                  }`}
              >
                {tab === "flights" ? "✈ Flights" : "🏨 Hotels"}
              </button>
            ))}
          </div>

          <SearchBar activeTab={activeTab} />
        </div>
      </div>
    </div>
  );
}
