// src/components/hotels/hotelData.js

import tajBanjaraImg  from "../../assets/hotels/taj-banjara.svg";
import novotelImg     from "../../assets/hotels/novotel.svg";
import lemonTreeImg   from "../../assets/hotels/lemon-tree.svg";
import marriottImg    from "../../assets/hotels/marriott.svg";
import ibisImg        from "../../assets/hotels/ibis.svg";
import itcKohenurImg  from "../../assets/hotels/itc-kohenur.svg";
import fortuneParkImg from "../../assets/hotels/fortune-park.svg";
import treeboImg      from "../../assets/hotels/treebo.svg";

export const hotelData = [
  {
    id: 1,
    name: "The Taj Banjara",
    location: "Banjara Hills, Hyderabad",
    image: tajBanjaraImg,       // ✅ local
    rating: 5, reviews: 1240,
    price: 8500, originalPrice: 11000,
    amenities: ["wifi","pool","gym","spa","restaurant","parking"],
    type: "luxury", badge: "Best Seller",
    lat: 17.4156, lng: 78.4347,
  },
  {
    id: 2,
    name: "Novotel Hyderabad",
    location: "HITECH City, Hyderabad",
    image: novotelImg,          // ✅ local
    rating: 4, reviews: 876,
    price: 5200, originalPrice: 7000,
    amenities: ["wifi","pool","gym","restaurant","parking"],
    type: "business", badge: "Top Rated",
    lat: 17.4435, lng: 78.3772,
  },
  {
    id: 3,
    name: "Lemon Tree Hotel",
    location: "Begumpet, Hyderabad",
    image: lemonTreeImg,        // ✅ local
    rating: 4, reviews: 654,
    price: 3800, originalPrice: 5000,
    amenities: ["wifi","gym","restaurant","parking"],
    type: "business", badge: "Great Value",
    lat: 17.4399, lng: 78.4685,
  },
  {
    id: 4,
    name: "Marriott Hyderabad",
    location: "Somajiguda, Hyderabad",
    image: marriottImg,         // ✅ local
    rating: 5, reviews: 2100,
    price: 12000, originalPrice: 15000,
    amenities: ["wifi","pool","gym","spa","restaurant","parking"],
    type: "luxury", badge: "Premium",
    lat: 17.4218, lng: 78.4626,
  },
  {
    id: 5,
    name: "Ibis Styles",
    location: "Madhapur, Hyderabad",
    image: ibisImg,             // ✅ local
    rating: 3, reviews: 430,
    price: 2500, originalPrice: 3500,
    amenities: ["wifi","restaurant","parking"],
    type: "budget", badge: "Budget Pick",
    lat: 17.4485, lng: 78.3908,
  },
  {
    id: 6,
    name: "ITC Kohenur",
    location: "Kondapur, Hyderabad",
    image: itcKohenurImg,       // ✅ local
    rating: 5, reviews: 1890,
    price: 14500, originalPrice: 18000,
    amenities: ["wifi","pool","gym","spa","restaurant","parking"],
    type: "luxury", badge: "5 Star",
    lat: 17.4594, lng: 78.3742,
  },
  {
    id: 7,
    name: "Fortune Park",
    location: "Banjara Hills, Hyderabad",
    image: fortuneParkImg,      // ✅ local
    rating: 4, reviews: 520,
    price: 4200, originalPrice: 5500,
    amenities: ["wifi","pool","restaurant","parking"],
    type: "business", badge: null,
    lat: 17.4112, lng: 78.4421,
  },
  {
    id: 8,
    name: "Treebo Trend",
    location: "Ameerpet, Hyderabad",
    image: treeboImg,           // ✅ local
    rating: 3, reviews: 210,
    price: 1800, originalPrice: 2500,
    amenities: ["wifi","parking"],
    type: "budget", badge: "Cheap Stay",
    lat: 17.4375, lng: 78.4482,
  },
];