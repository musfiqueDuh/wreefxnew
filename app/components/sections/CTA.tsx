"use client";

import { motion } from "framer-motion";

export default function FinalCTA() {
  return (
    <section className="py-40 global-gradient text-center text-white px-6">

      <motion.h2
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-5xl font-bold mb-10"
      >
        Ready to Begin?
      </motion.h2>

      <button className="px-10 py-5 bg-white text-black rounded-full font-semibold hover:bg-black hover:text-white transition">
        DEMO CTA
      </button>

    </section>
  );
}
