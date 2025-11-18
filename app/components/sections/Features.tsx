"use client";

import { motion } from "framer-motion";
import { Sparkles, BadgePercent, Layers, Presentation, Rocket, Bot } from "lucide-react";

const services = [
  {
    icon: <Rocket size={32} />,
    title: "Viral Content Engine",
    desc: "Reels, graphics & captions that convert — like the $1K/month coach retainer.",
  },
  {
    icon: <Layers size={32} />,
    title: "Premium Brand Identity",
    desc: "Logos, packaging, social kits — Buno went from homemade to 30K+ followers.",
  },
  {
    icon: <Presentation size={32} />,
    title: "Pitch & Proposal Decks",
    desc: "Competition-grade visuals that land PRs & sponsors (Duburi × Robi Axiata).",
  },
  {
    icon: <Sparkles size={32} />,
    title: "Full Social Management",
    desc: "Strategy + execution + analytics. Zero burnout for you. Full-stack content system.",
  },
  {
    icon: <BadgePercent size={32} />,
    title: "Personalised Web Apps",
    desc: "Reduce stress, Event-based digitalization, Personalise your own Business Workflow. Fast, scalable, practical.",
  },
  {
    icon: <Bot size={32} />,
    title: "AI Integration & Systems",
    desc: "Get ahead of your Competitors, Build Smart Systems and Data-driven efficiency!",
  }
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative py-24 px-6 max-w-6xl mx-auto"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          What I Do Best  
          <span className="text-green-400"> (Solo, Fast, Results-Driven)</span>
        </h2>

        <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
          Trusted by e-commerce brands, coaches, and startups who want speed, quality, and growth.
        </p>
      </motion.div>

      {/* Services Grid */}
      <div className="grid md:grid-cols-2 gap-10">
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 40, rotate: 2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: index * 0.15 }}
            className="
              group relative p-8 rounded-3xl
              bg-white/[0.03] backdrop-blur-xl
              border border-white/10
              shadow-[0_0_25px_rgba(0,0,0,0.25)]
              hover:shadow-[0_0_40px_rgba(0,255,120,0.15)]
              transition-all cursor-pointer
              hover:-translate-y-2
            "
          >
            {/* Icon */}
            <div className="
              mb-6 p-4 w-fit rounded-2xl
              bg-green-500/10 text-green-400
              group-hover:scale-110 transition-transform
            ">
              {service.icon}
            </div>

            {/* Title */}
            <h3 className="text-xl font-semibold mb-3 text-white">
              {service.title}
            </h3>

            {/* Description */}
            <p className="text-gray-400 leading-relaxed text-sm md:text-base">
              {service.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
