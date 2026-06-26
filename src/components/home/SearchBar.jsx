// src/components/home/SearchBar.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchBar({ activeTab }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    from: "", to: "", date: "", returnDate: "", guests: 1,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSearch = () => {
    if (activeTab === "flights") navigate("/flights");
    else navigate("/hotels");
  };

  const inputClass = `w-full border border-gray-200 rounded-xl px-4 py-3 text-sm
    text-gray-700 focus:outline-none focus:ring-2 focus:ring-sky-400`;

  const labelClass = "block text-xs text-gray-400 mb-1 font-medium";

  if (activeTab === "flights") {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div>
          <label className={labelClass}>From</label>
          <input name="from" value={form.from} onChange={handleChange}
            placeholder="City or Airport" className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>To</label>
          <input name="to" value={form.to} onChange={handleChange}
            placeholder="City or Airport" className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Departure</label>
          <input type="date" name="date" value={form.date}
            onChange={handleChange} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Return</label>
          <input type="date" name="returnDate" value={form.returnDate}
            onChange={handleChange} className={inputClass} />
        </div>
        <div className="col-span-2 md:col-span-4">
          <button onClick={handleSearch}
            className="w-full bg-sky-500 hover:bg-sky-600 text-white font-semibold
              py-3 rounded-xl transition-all active:scale-95">
            Search Flights ✈
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      <div>
        <label className={labelClass}>Destination</label>
        <input name="to" value={form.to} onChange={handleChange}
          placeholder="City or Hotel" className={inputClass} />
      </div>
      <div>
        <label className={labelClass}>Check In</label>
        <input type="date" name="date" value={form.date}
          onChange={handleChange} className={inputClass} />
      </div>
      <div>
        <label className={labelClass}>Check Out</label>
        <input type="date" name="returnDate" value={form.returnDate}
          onChange={handleChange} className={inputClass} />
      </div>
      <div>
        <label className={labelClass}>Guests</label>
        <select name="guests" value={form.guests}
          onChange={handleChange} className={inputClass}>
          {[1,2,3,4,5].map(n => (
            <option key={n} value={n}>{n} Guest{n > 1 ? "s" : ""}</option>
          ))}
        </select>
      </div>
      <div className="col-span-2 md:col-span-4">
        <button onClick={handleSearch}
          className="w-full bg-sky-500 hover:bg-sky-600 text-white font-semibold
            py-3 rounded-xl transition-all active:scale-95">
          Search Hotels 🏨
        </button>
      </div>
    </div>
  );
}