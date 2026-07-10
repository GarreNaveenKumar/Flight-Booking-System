// src/components/hotelbooking/HotelStepIndicator.jsx

const STEPS = [
  { id: 1, label: "Stay Details", icon: "🏨" },
  { id: 2, label: "Guest Info",   icon: "👤" },
  { id: 3, label: "Payment",      icon: "💳" },
  { id: 4, label: "Confirm",      icon: "✅" },
];

export default function HotelStepIndicator({ currentStep }) {
  return (
    <div className="bg-white rounded-2xl border
      border-gray-100 shadow-sm px-6 py-5 mb-6">
      <div className="flex items-center justify-between
        relative">

        {/* Connector line */}
        <div className="absolute top-5 left-0 right-0
          h-px bg-gray-200 z-0 mx-10" />

        {STEPS.map((step) => {
          const isDone   = currentStep > step.id;
          const isActive = currentStep === step.id;

          return (
            <div key={step.id}
              className="flex flex-col items-center
                gap-2 z-10">
              <div className={`w-10 h-10 rounded-full
                flex items-center justify-center text-sm
                font-bold border-2 transition-all
                ${isDone
                  ? "bg-green-500 border-green-500 text-white"
                  : isActive
                  ? "bg-sky-500 border-sky-500 text-white"
                  : "bg-white border-gray-200 text-gray-300"
                }`}>
                {isDone ? "✓" : step.icon}
              </div>
              <span className={`text-xs font-medium
                hidden sm:block
                ${isDone
                  ? "text-green-500"
                  : isActive
                  ? "text-sky-500"
                  : "text-gray-300"
                }`}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}