import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedProduct from "@/components/FeaturedProduct";
import WhyChooseUs from "@/components/WhyChooseUs";
import Services from "@/components/Services";
import Technology from "@/components/Technology";
import About from "@/components/About";
import Support from "@/components/Support";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <FeaturedProduct />
      <WhyChooseUs />
      <Services />
      <Technology />
      <About />
      <Support />
      <Footer />
    </>
  );
}