import Hero from "@/app/components/sections/Hero";
import Features from "@/app/components/sections/Features";
import Testimonials from "@/app/components/sections/Testimonials";
import FounderNote from "@/app/components/sections/FounderNote";
import FinalCTA from "@/app/components/sections/CTA";
import Footer from "@/app/components/sections/Footer";
import Navbar from "@/app/components/Navbar";

export default function Page() {
  return (
    <>
    <Navbar />

      <Hero />
      <Features />
      <Testimonials />
      <FounderNote />
      <FinalCTA />
      <Footer />
    </>
  );
}
