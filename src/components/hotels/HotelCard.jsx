// src/components/hotels/HotelCard.jsx
import { useState }      from "react";
import { useNavigate }   from "react-router-dom";

const AMENITY_ICONS = {
  wifi:       { icon: "📶", label: "WiFi"       },
  pool:       { icon: "🏊", label: "Pool"       },
  gym:        { icon: "💪", label: "Gym"        },
  spa:        { icon: "💆", label: "Spa"        },
  restaurant: { icon: "🍽", label: "Restaurant" },
  parking:    { icon: "🅿", label: "Parking"    },
};

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s}
          className={`text-sm
            ${s <= rating
              ? "text-yellow-400"
              : "text-gray-200"
            }`}>
          ★
        </span>
      ))}
    </div>
  );
}

export default function HotelCard({ hotel }) {
  const [wishlist, setWishlist] = useState(false);
  const navigate = useNavigate();

  const discount = Math.round(
    ((hotel.originalPrice - hotel.price)
      / hotel.originalPrice) * 100
  );

  return (
    <div className="bg-white rounded-2xl border
      border-gray-100 shadow-sm hover:shadow-lg
      transition-all duration-300 overflow-hidden group">

      {/* Image */}
      <div className="relative overflow-hidden h-52">
        <img
          src={hotel.image}
          alt={hotel.name}
          className="w-full h-full object-cover
            group-hover:scale-105 transition-transform
            duration-500"
        />

        {/* Wishlist */}
        <button
          onClick={() => setWishlist(!wishlist)}
          className="absolute top-3 right-3 w-8 h-8
            rounded-full bg-white/90 flex items-center
            justify-center shadow-sm
            hover:scale-110 transition-transform">
          <span className={
            wishlist ? "text-red-500" : "text-gray-400"
          }>
            {wishlist ? "♥" : "♡"}
          </span>
        </button>

        {/* Badge */}
        {hotel.badge && (
          <span className="absolute top-3 left-3
            bg-sky-500 text-white text-xs font-semibold
            px-3 py-1 rounded-full">
            {hotel.badge}
          </span>
        )}

        {/* Discount */}
        {discount > 0 && (
          <span className="absolute bottom-3 left-3
            bg-green-500 text-white text-xs font-bold
            px-2 py-1 rounded-lg">
            {discount}% OFF
          </span>
        )}
      </div>

      {/* Body */}
      <div className="p-5">

        <div className="mb-3">
          <h3 className="font-bold text-gray-800 text-lg
            leading-tight group-hover:text-sky-600
            transition-colors">
            {hotel.name}
          </h3>
          <p className="text-gray-400 text-sm mt-1
            flex items-center gap-1">
            <span>📍</span> {hotel.location}
          </p>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-4">
          <StarRating rating={hotel.rating} />
          <span className="bg-sky-50 text-sky-600 text-xs
            font-bold px-2 py-0.5 rounded-lg">
            {hotel.rating}.0
          </span>
          <span className="text-gray-400 text-xs">
            ({hotel.reviews.toLocaleString()} reviews)
          </span>
        </div>

        {/* Amenities */}
        <div className="flex flex-wrap gap-2 mb-4">
          {hotel.amenities.slice(0, 4).map((a) => (
            <span key={a}
              className="flex items-center gap-1 text-xs
                text-gray-500 bg-gray-50 border
                border-gray-100 px-2 py-1 rounded-lg">
              {AMENITY_ICONS[a]?.icon}{" "}
              {AMENITY_ICONS[a]?.label}
            </span>
          ))}
          {hotel.amenities.length > 4 && (
            <span className="text-xs text-sky-500
              bg-sky-50 border border-sky-100 px-2 py-1
              rounded-lg">
              +{hotel.amenities.length - 4} more
            </span>
          )}
        </div>

        {/* Price & Book */}
        <div className="flex items-end justify-between
          pt-4 border-t border-gray-100">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-extrabold
                text-gray-800">
                ₹{hotel.price.toLocaleString()}
              </span>
              <span className="text-sm text-gray-400
                line-through">
                ₹{hotel.originalPrice.toLocaleString()}
              </span>
            </div>
            <p className="text-xs text-gray-400">
              per night + taxes
            </p>
          </div>

          {/* ✅ Goes to hotel booking page */}
          <button
            onClick={() =>
              navigate(`/booking/hotel/${hotel.id}`)
            }
            className="bg-sky-500 hover:bg-sky-600
              active:scale-95 text-white font-semibold
              py-2.5 px-5 rounded-xl transition-all
              duration-200 text-sm">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}