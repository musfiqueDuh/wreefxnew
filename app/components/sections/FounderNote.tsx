"use client";

import { motion } from "framer-motion";

export default function FounderNote() {
  return (
    <section className="py-32 bg-black text-white px-6">

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto text-center"
      >
        <h2 className="text-4xl font-bold mb-8">Meet the Founder</h2>

        <p className="text-gray-400 text-sm mb-6 leading-relaxed">
          Demo founder note. Placeholder text.
        </p>

        <h3 className="text-xl font-semibold mb-6">Demo Founder</h3>

        <div className="flex justify-center gap-4">
          {["LinkedIn", "Instagram", "Twitter", "Website"].map((item) => (
            <button
              key={item}
              className="px-4 py-2 border border-white/20 rounded-full text-sm hover:bg-white hover:text-black transition"
            >
              {item}
            </button>
          ))}
        </div>
      </motion.div>

    </section>
  );
}
