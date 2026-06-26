// src/components/home/Testimonials.jsx

const reviews = [
  {
    name: "Priya Sharma",
    location: "Mumbai, India",
    avatar: "PS",
    rating: 5,
    text: "Booked my Bali trip through TravelEase. The prices were unbeatable and the entire process was so smooth. Will definitely use again!",
    trip: "Bali Trip",
  },
  {
    name: "Rahul Mehta",
    location: "Hyderabad, India",
    avatar: "RM",
    rating: 5,
    text: "Amazing experience! Got flights to Dubai at half the price I found elsewhere. Customer support was super helpful when I needed to reschedule.",
    trip: "Dubai Trip",
  },
  {
    name: "Ananya Singh",
    location: "Delhi, India",
    avatar: "AS",
    rating: 4,
    text: "Very easy to use platform. Found a great hotel in Paris within minutes. The booking confirmation was instant. Highly recommend!",
    trip: "Paris Trip",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-sky-500 font-medium uppercase tracking-widest text-sm">
            Reviews
          </p>
          <h2 className="text-4xl font-bold text-gray-800 mt-2">
            What Travelers Say
          </h2>
          <p className="text-gray-400 mt-3">
            Real reviews from real travelers
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div key={i}
              className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-md
                transition-shadow border border-gray-100">

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, s) => (
                  <span key={s}
                    className={s < r.rating ? "text-yellow-400" : "text-gray-200"}>
                    ★
                  </span>
                ))}
              </div>

              {/* Review Text */}
              <p className="text-gray-600 leading-relaxed mb-6 italic">
                "{r.text}"
              </p>

              {/* Trip Tag */}
              <span className="text-xs bg-sky-50 text-sky-500 px-3 py-1
                rounded-full font-medium mb-4 inline-block">
                ✈ {r.trip}
              </span>

              {/* Reviewer */}
              <div className="flex items-center gap-3 mt-4 pt-4
                border-t border-gray-100">
                <div className="w-10 h-10 rounded-full bg-sky-500 text-white
                  flex items-center justify-center font-bold text-sm">
                  {r.avatar}
                </div>
                <div>
                  <p className="font-semibold text-gray-800 text-sm">{r.name}</p>
                  <p className="text-gray-400 text-xs">{r.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}