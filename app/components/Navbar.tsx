"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Languages } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lang, setLang] = useState("EN");
  const [lastY, setLastY] = useState(0);

  // Hide navbar on scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > lastY && currentY > 80) setHidden(true);
      else setHidden(false);
      setLastY(currentY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastY]);

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{
        y: hidden ? -90 : 0,
        opacity: 1,
      }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="
        fixed top-0 left-1/2 -translate-x-1/2
        w-[94%] md:w-[90%] lg:w-[80%]
        z-50 mt-4
        px-5 py-3
        rounded-2xl
        bg-black/50 dark:bg-black/40
        backdrop-blur-2xl
        border border-white/10
        text-white flex items-center justify-between
        shadow-[0_8px_32px_rgba(0,0,0,0.25)]
      "
    >
      {/* Logo */}
      <div className="text-xl font-semibold tracking-wide">
        WreefX
      </div>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-7 text-sm font-medium">
        {["Services", "Pricing", "Work", "Contact"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="hover:text-white/80 transition"
          >
            {item}
          </a>
        ))}

        {/* Language Switch */}
        <button
          onClick={() => setLang(lang === "EN" ? "BN" : "EN")}
          className="text-xs flex items-center gap-1 opacity-80 hover:opacity-100"
        >
          <Languages size={15} /> {lang}
        </button>

        {/* WhatsApp CTA */}
        <a
          href="https://wa.me/8801712345678?text=Hi!%20I%20want%20a%2015-minute%20brand%20audit"
          target="_blank"
          className="
            px-4 py-2 bg-green-500 hover:bg-green-600 
            text-white rounded-full text-sm flex items-center gap-2
            transition font-semibold shadow-md
          "
        >
          <Phone size={16} /> Whatsapp
        </a>
      </div>

      {/* Mobile Hamburger */}
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden text-2xl font-bold"
      >
        ☰
      </button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="
              absolute top-[110%] left-0 w-full
              bg-black/80 backdrop-blur-xl
              border border-white/10
              rounded-2xl py-6 px-6
              flex flex-col gap-5 text-center
            "
          >
            {["Services", "Pricing", "Work", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="text-white text-base py-1 tracking-wide"
              >
                {item}
              </a>
            ))}

            {/* Language Switch */}
            <button
              onClick={() => setLang(lang === "EN" ? "BN" : "EN")}
              className="flex items-center justify-center gap-2 text-sm mx-auto mt-2 opacity-80"
            >
              <Languages size={16} /> {lang}
            </button>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/8801711654830?text=Hi!%20I%20want%20a%2015-min%20brand%20audit"
              target="_blank"
              className="
                w-[80%] mx-auto mt-2
                px-5 py-3 bg-green-500 hover:bg-green-600 
                text-white rounded-full font-semibold transition
                flex items-center justify-center gap-2
              "
            >
              <Phone size={18} /> Whatsapp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
