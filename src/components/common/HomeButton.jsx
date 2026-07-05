// src/components/common/HomeButton.jsx
import { useNavigate } from "react-router-dom";

export default function HomeButton() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate("/")}
      className="flex items-center gap-2 bg-sky-500 hover:bg-sky-600
        text-white font-semibold px-5 py-2.5 rounded-xl
        transition-all active:scale-95 shadow-md shadow-sky-200">
      🏠 Home
    </button>
  );
}