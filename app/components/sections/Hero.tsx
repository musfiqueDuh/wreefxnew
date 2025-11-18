"use client";

import MarqueeBanner from "../MarqueeBanner";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import MorphingCTA from "../MorphingCTA";

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-16 md:pt-32">

      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover opacity-80"
        src="/demo-video.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px]"></div>

      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.0, ease: "easeOut" }}
        className="relative z-10 w-full px-5 text-center max-w-3xl mx-auto flex flex-col items-center"
      >
        {/* 🔥 Premium Marquee */}
        <div className="mb-6 w-full">
          <div className="overflow-hidden rounded-full border border-white/10 bg-white/5 backdrop-blur-xl py-2">
            <MarqueeBanner small />
          </div>
        </div>

        {/* Headline */}
        
        <h1 className="font-bold text-white leading-[1.15] 
          text-[1.9rem] sm:text-[2.4rem] md:text-[3.2rem] 
          drop-shadow-xl">
          From Fair Stalls to Global Stages
          <br className="hidden sm:block" />
          I Turn Ideas into Viral Brands, Alone.
        </h1>

        {/* Subheadline */}
        <p className="mt-4 mb-8 text-gray-300 font-medium 
          text-[1rem] sm:text-[1.1rem] leading-relaxed">
          Helped 50K+ followers grow · $1lac+/monthly secured · RoboSub silver visuals  
          <br className="hidden sm:block" />
          Starting at <span className="text-white font-semibold">৳8,000</span>
        </p>

        {/* CTA */}
        <motion.a
          href="https://wa.me/8801712345678?text=Hi!%20I%20want%20a%2015-min%20brand%20audit"
          target="_blank"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          className="
            inline-flex items-center gap-2
            px-6 py-3 sm:px-8 sm:py-4
            bg-green-500 text-black
            font-semibold rounded-full
            text-[0.95rem] sm:text-[1rem]
            shadow-lg shadow-green-500/30
            hover:bg-green-600 hover:text-white
            transition-all
          "
        >
          <Phone size={18} />
          Book a Free 15-Min Audit
        </motion.a>
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 w-full h-24 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </section>
  );
}
