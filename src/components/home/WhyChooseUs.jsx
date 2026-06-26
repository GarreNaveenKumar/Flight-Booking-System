// src/components/home/WhyChooseUs.jsx

const features = [
  {
    icon: "💰",
    title: "Best Price Guarantee",
    desc: "We compare prices from 500+ airlines and hotels to get you the lowest fare every time.",
    color: "bg-yellow-50 border-yellow-200",
    iconBg: "bg-yellow-100",
  },
  {
    icon: "🛡️",
    title: "Safe & Secure Booking",
    desc: "Your payments and personal data are fully protected with bank-level 256-bit encryption.",
    color: "bg-sky-50 border-sky-200",
    iconBg: "bg-sky-100",
  },
  {
    icon: "🎧",
    title: "24/7 Customer Support",
    desc: "Our travel experts are available around the clock to assist you wherever you are.",
    color: "bg-green-50 border-green-200",
    iconBg: "bg-green-100",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-sky-500 font-medium uppercase tracking-widest text-sm">
            Why Us
          </p>
          <h2 className="text-4xl font-bold text-gray-800 mt-2">
            Why Choose TravelEase?
          </h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto">
            Millions of travelers trust us for their bookings. Here's why.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div
              key={i}
              className={`border rounded-2xl p-8 text-center hover:-translate-y-2
                transition-transform duration-300 ${f.color}`}
            >
              <div className={`w-16 h-16 ${f.iconBg} rounded-full flex items-center
                justify-center text-3xl mx-auto mb-5`}>
                {f.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{f.title}</h3>
              <p className="text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Stats Row */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center
          bg-sky-500 rounded-2xl py-10">
          {[
            { value: "50K+", label: "Happy Travelers" },
            { value: "200+", label: "Destinations" },
            { value: "98%", label: "Satisfaction Rate" },
            { value: "24/7", label: "Support" },
          ].map((stat, i) => (
            <div key={i}>
              <p className="text-4xl font-extrabold text-white">{stat.value}</p>
              <p className="text-sky-100 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}