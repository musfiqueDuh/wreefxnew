"use client";

import { motion } from "framer-motion";
import React from "react";

export default function MarqueeBanner({ small = false }) {
  const content =
    "🚀 Instant Growth · Viral Branding · AI-Powered Content Systems · 15-Min Strategy Call Available · ";
  const repeatedContent = content.repeat(4);

  const height = small ? "32px" : "42px";
  const fontSize = small ? "1rem" : "0.9rem";
  const duration = small ? "18s" : "24s";

  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      style={
        {
          "--marquee-height": height,
          "--marquee-size": fontSize,
          "--marquee-duration": duration,
        } as React.CSSProperties
      }
      className="
        relative overflow-hidden
        rounded-full 
        px-4
        bg-black/5
        border border-white/10
        backdrop-blur-xl
      "
    >
      {/* Left Fade */}


      {/* Wrapper */}
      <div className="flex items-center" style={{ height: "var(--marquee-height)" }}>
        <div
          className="
            whitespace-nowrap flex-shrink-0
            text-white/90 tracking-wide
            animate-[slide_var(--marquee-duration)_linear_infinite]
            hover:[animation-play-state:paused]
          "
          style={{ fontSize: "var(--marquee-size)" }}
        >
          {repeatedContent}
        </div>

        <div
          className="
            whitespace-nowrap flex-shrink-0
            text-white/90 tracking-wide
            animate-[slide_var(--marquee-duration)_linear_infinite]
            hover:[animation-play-state:paused]
          "
          aria-hidden="true"
          style={{ fontSize: "var(--marquee-size)" }}
        >
          {repeatedContent}
        </div>
      </div>

      {/* Keyframes */}
      <style>{`
        @keyframes slide {
          0%   { transform: translateX(0%); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
    </motion.div>
  );
}
