// src/pages/HomePage.jsx
import Hero from "../components/home/Hero";
import Destinations from "../components/home/Destinations";
import WhyChooseUs from "../components/home/WhyChooseUs";
import Testimonials from "../components/home/Testimonials";
import Newsletter from "../components/home/Newsletter";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Destinations />
      <WhyChooseUs />
      <Testimonials />
      <Newsletter />
    </main>
  );
}