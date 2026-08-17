"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";

export function ProjectCounter() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="project-counter"
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.7 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="project-counter__heart" aria-hidden="true">
        <Heart fill="currentColor" />
      </span>
      <span className="project-counter__label">
        Projects managed through 2025 - 2026
      </span>
    </motion.div>
  );
}
