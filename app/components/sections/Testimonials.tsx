"use client";

import { motion } from "framer-motion";

export default function Testimonials() {
  return (
    <section className="py-32 global-gradient text-white">

      <h2 className="text-center text-4xl font-bold mb-16">
        DEMO CLIENT FEEDBACK
      </h2>

      <div className="flex overflow-x-auto gap-6 px-6 pb-6">

        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="min-w-[300px] rounded-xl bg-black/70 backdrop-blur-lg p-6 border border-white/10"
          >
            <p className="text-gray-300 text-sm mb-4">
              “Demo testimonial feedback number {i}. Love the service.”
            </p>
            <h4 className="font-semibold text-md">Demo Client {i}</h4>
          </motion.div>
        ))}

      </div>

    </section>
  );
}
