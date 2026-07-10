// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import ScrollToTop from "./components/common/ScrollToTop";
import HomePage from "./pages/HomePage";
import FlightsPage from "./pages/FlightPage";
import HotelsPage from "./pages/HotelsPage";
import BookingPage from "./pages/BookingPage";
import ConfirmationPage from "./pages/ConfirmationPage";
import SignInPage from "./pages/SignInPage";
import HotelBookingPage from "./pages/HotelBookingPage";
import HotelConfirmationPage from "./pages/HotelConfirmationPage";







export default function App() {
  return (
    <BrowserRouter>
     
     <Navbar />
     <ScrollToTop/>
    
      

     
      <Routes>

       
        <Route path="/"       element={<SignInPage />}/>
      <Route path="/signin" element={<SignInPage />} />
       
        <Route path="/home" element={<HomePage />} />
        <Route path="/flights" element={<FlightsPage />} />
         <Route path="/hotels" element={<HotelsPage />} />
         <Route path="/booking/:type/:id" element={<BookingPage />} />
         <Route path="/confirmation" element={<ConfirmationPage />}/>
         <Route path="/booking/hotel/:id" element={<HotelBookingPage />} />
         <Route path="/hotel-confirmation"element={<HotelConfirmationPage />} />

       
      </Routes>
      <Footer />
      
    </BrowserRouter>
  );
}