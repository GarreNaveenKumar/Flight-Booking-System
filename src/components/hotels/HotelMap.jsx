// src/components/hotels/HotelMap.jsx

export default function HotelMap({ hotels }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100
      shadow-sm overflow-hidden">

      {/* Map Header */}
      <div className="px-5 py-4 border-b border-gray-100 flex
        justify-between items-center">
        <div>
          <h3 className="font-bold text-gray-800">Hotels on Map</h3>
          <p className="text-sm text-gray-400">
            {hotels.length} properties in Hyderabad
          </p>
        </div>
        <span className="text-xs bg-sky-50 text-sky-500 px-3 py-1
          rounded-full border border-sky-100">
          📍 Hyderabad, India
        </span>
      </div>

      {/* Embedded Google Map */}
      <div className="relative w-full h-[500px]">
        <iframe
          title="Hotel Map"
          width="100%"
          height="100%"
          loading="lazy"
          style={{ border: 0 }}
          src={`https://www.google.com/maps/embed/v1/search?key=YOUR_GOOGLE_MAPS_API_KEY&q=hotels+in+Hyderabad,India`}
        />

        {/* Hotel Pins Overlay (when no API key) */}
        <div className="absolute inset-0 bg-gray-100 flex flex-col
          items-center justify-center gap-3">
          <p className="text-5xl">🗺️</p>
          <p className="font-bold text-gray-700 text-lg">Map View</p>
          <p className="text-gray-400 text-sm text-center max-w-xs">
            Add your Google Maps API key in HotelMap.jsx to enable
            the interactive map
          </p>

          {/* Hotel List on Map */}
          <div className="w-full max-w-sm mt-4 space-y-2 px-4">
            {hotels.slice(0, 4).map((h) => (
              <div key={h.id}
                className="bg-white rounded-xl px-4 py-3 flex
                  justify-between items-center shadow-sm border
                  border-gray-100">
                <div>
                  <p className="font-semibold text-gray-700 text-sm">
                    {h.name}
                  </p>
                  <p className="text-xs text-gray-400">{h.location}</p>
                </div>
                <span className="text-sky-500 font-bold text-sm">
                  ₹{h.price.toLocaleString()}
                </span>
              </div>
            ))}
            {hotels.length > 4 && (
              <p className="text-center text-xs text-gray-400 pt-1">
                +{hotels.length - 4} more hotels
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}