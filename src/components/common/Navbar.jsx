// src/components/common/Navbar.jsx
import { Link } from "react-router-dom";
import { FaPlaneDeparture } from "react-icons/fa";
import HomeButton from "./HomeButton";


export default function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/home" className="flex items-center gap-2 text-primary font-bold text-xl">
          <FaPlaneDeparture /> TravelEase
        </Link>
        <div className="flex gap-6 text-gray-600 font-medium">
             <Link to="/home" className="hover:text-primary">Home</Link>
          <Link to="/flights" className="hover:text-primary">Flights</Link>
          <Link to="/hotels" className="hover:text-primary">Hotels</Link>
         <Link to="/signin" className="bg-sky-500 hover:bg-sky-600 text-white
    px-5 py-2.5 rounded-xl font-semibold text-sm
    transition-all active:scale-95">
  Sign In
</Link>
        </div>
      </div>
    </nav>
  );
}