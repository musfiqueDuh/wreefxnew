// MorphingCTA.tsx
"use client";

import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import React, { useState } from "react";

interface MorphingCTAProps {
  href: string;
}

const MorphingCTA: React.FC<MorphingCTAProps> = ({ href }) => {
  // State to control expansion
  const [isExpanded, setIsExpanded] = useState(false);

  // Framer Motion Variants for smooth text visibility
  const textVariants = {
    hidden: { 
        width: 0, 
        opacity: 0, 
        transition: { duration: 0.2 } 
    },
    visible: { 
        width: "auto", 
        opacity: 1, 
        transition: { duration: 0.4, delay: 0.1 } 
    },
  };

  return (
    <motion.a
      href={href}
      target="_blank"
      // Use onHoverStart and onHoverEnd to control the state
      onHoverStart={() => setIsExpanded(true)}
      onHoverEnd={() => setIsExpanded(false)}
      
      // Framer Motion properties for the container animation
      initial={false}
      animate={{ 
        width: isExpanded ? "auto" : 52, // 52px is roughly the size of the icon/padding
        paddingLeft: isExpanded ? "1.5rem" : "0.8rem", 
        paddingRight: isExpanded ? "1.5rem" : "0.8rem",
        transition: { type: "spring", stiffness: 400, damping: 30 }
      }}
      
      className="
        inline-flex items-center justify-center gap-2
        py-3 sm:py-4
        bg-green-500 text-black
        font-semibold rounded-full
        text-[0.95rem] sm:text-[1rem]
        shadow-lg shadow-green-500/30
        hover:bg-green-600 hover:text-white
        transition-colors
        overflow-hidden
      "
    >
      {/* Icon: Always visible */}
      <Phone size={18} />

      {/* Text: Animated to show/hide */}
      <motion.span
        variants={textVariants}
        initial="hidden"
        animate={isExpanded ? "visible" : "hidden"}
        className="whitespace-nowrap" // Prevents text from wrapping
      >
        Book a Free 15-Min Audit
      </motion.span>
    </motion.a>
  );
};

export default MorphingCTA;