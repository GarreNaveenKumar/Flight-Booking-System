// src/components/common/ScrollToTop.jsx
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Scroll to top every time route changes
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant", // instant = no animation
    });
  }, [pathname]); // runs whenever URL changes

  return null; // renders nothing
}