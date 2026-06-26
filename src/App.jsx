// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import HomePage from "./pages/HomePage";
import FlightsPage from "./pages/FlightPage";
import HotelsPage from "./pages/HotelsPage";
import BookingPage from "./pages/BookingPage";
import ConfirmationPage from "./pages/ConfirmationPage";
import SignInPage from "./pages/SignInPage";







export default function App() {
  return (
    <BrowserRouter>
     
     <Navbar />
    
      

     
      <Routes>
       
        
      <Route path="/signin" element={<SignInPage />} />
       
        <Route path="/home" element={<HomePage />} />
        <Route path="/flights" element={<FlightsPage />} />
         <Route path="/hotels" element={<HotelsPage />} />
         <Route path="/booking/:type/:id" element={<BookingPage />} />
         <Route path="/confirmation" element={<ConfirmationPage />}/>

       
      </Routes>
      <Footer />
      
    </BrowserRouter>
  );
}