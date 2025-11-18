import Navbar from "./Navbar";
import Hero from "./sections/Hero";
import Problem from "./sections/Problem";
import Offer from "./sections/Offer";
import Features from "./sections/Features";
import Process from "./sections/Process";
import FAQ from "./sections/FAQ";
import CTA from "./sections/CTA";

export default function LandingPage() {
  return (
    <div className="bg-gray-950 text-white font-sans">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Offer />
        <Process />
        <Features />
        <FAQ />
        <CTA />
      </main>
      <footer className="text-center py-10 text-gray-500 text-sm border-t border-gray-800">
        © {new Date().getFullYear()} Conversion Catalyst — All Rights Reserved.
      </footer>
    </div>
  );
}
