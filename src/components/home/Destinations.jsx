// src/components/home/Destinations.jsx

const destinations = [
  { id: 1, name: "Bali", country: "Indonesia", price: "24,999",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600",
    tag: "Trending" },
  { id: 2, name: "Paris", country: "France", price: "54,999",
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=600",
    tag: "Popular" },
  { id: 3, name: "Maldives", country: "South Asia", price: "89,999",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600",
    tag: "Luxury" },
  { id: 4, name: "Tokyo", country: "Japan", price: "62,999",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600",
    tag: "Culture" },
  { id: 5, name: "Dubai", country: "UAE", price: "41,999",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600",
    tag: "Shopping" },
  { id: 6, name: "New York", country: "USA", price: "71,999",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600",
    tag: "City" },
];

export default function Destinations() {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-sky-500 font-medium uppercase tracking-widest text-sm">
            Explore
          </p>
          <h2 className="text-4xl font-bold text-gray-800 mt-2">
            Featured Destinations
          </h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto">
            Handpicked destinations loved by thousands of travelers worldwide
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((dest) => (
            <div
              key={dest.id}
              className="group relative rounded-2xl overflow-hidden cursor-pointer
                shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              {/* Image */}
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-64 object-cover group-hover:scale-110
                  transition-transform duration-500"
              />

              {/* Tag Badge */}
              <span className="absolute top-4 left-4 bg-white/90 text-sky-600
                text-xs font-semibold px-3 py-1 rounded-full">
                {dest.tag}
              </span>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t
                from-black/70 via-black/20 to-transparent" />

              {/* Bottom Info */}
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <h3 className="text-2xl font-bold">{dest.name}</h3>
                <p className="text-gray-300 text-sm mb-2">{dest.country}</p>
                <div className="flex justify-between items-center">
                  <span className="text-yellow-400 font-semibold">
                    From ₹{dest.price}
                  </span>
                  <button className="bg-sky-500 hover:bg-sky-600 text-white
                    text-xs px-4 py-1.5 rounded-full transition-all">
                    Explore →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-10">
          <button className="border-2 border-sky-500 text-sky-500 hover:bg-sky-500
            hover:text-white px-8 py-3 rounded-full font-semibold transition-all">
            View All Destinations
          </button>
        </div>
      </div>
    </section>
  );
}