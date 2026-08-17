"use client";

import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

export function ScrollIndicator() {
  return (
    <motion.div
      className="scroll-indicator"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.45, duration: 0.45 }}
      aria-hidden="true"
    >
      <span>Scroll Down</span>
      <motion.span
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown size={16} strokeWidth={2.5} />
      </motion.span>
    </motion.div>
  );
}
