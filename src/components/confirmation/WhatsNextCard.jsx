// src/components/confirmation/WhatsNextCard.jsx

const steps = [
  {
    step:  "01",
    icon:  "📧",
    title: "Check Your Email",
    desc:  "Your e-ticket and invoice have been sent to john@example.com",
    color: "bg-sky-50 border-sky-200 text-sky-600",
  },
  {
    step:  "02",
    icon:  "✅",
    title: "Web Check-In",
    desc:  "Check in online 24–48 hours before departure to choose your seat",
    color: "bg-green-50 border-green-200 text-green-600",
  },
  {
    step:  "03",
    icon:  "🧳",
    title: "Prepare Baggage",
    desc:  "Cabin: 7 kg, Check-in: 15 kg. Keep your ID and e-ticket ready",
    color: "bg-yellow-50 border-yellow-200 text-yellow-600",
  },
  {
    step:  "04",
    icon:  "🛫",
    title: "Reach Airport",
    desc:  "Arrive at least 2 hours before departure for domestic flights",
    color: "bg-purple-50 border-purple-200 text-purple-600",
  },
];

export default function WhatsNextCard() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100
      shadow-sm p-6 mb-5">

      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-orange-50 rounded-xl flex
          items-center justify-center text-xl">
          🗺️
        </div>
        <div>
          <h2 className="font-bold text-gray-800">What's Next?</h2>
          <p className="text-gray-400 text-sm">
            Follow these steps for a smooth journey
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {steps.map((s) => (
          <div key={s.step}
            className={`${s.color} border rounded-2xl p-5 relative
              overflow-hidden`}>

            {/* Step Number Watermark */}
            <span className="absolute top-3 right-4 text-5xl font-extrabold
              opacity-10">
              {s.step}
            </span>

            <span className="text-2xl mb-3 block">{s.icon}</span>
            <h3 className="font-bold text-gray-800 mb-1">{s.title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              {s.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}