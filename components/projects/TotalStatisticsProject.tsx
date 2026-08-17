"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { GoBackButton } from "./GoBackButton";

const enter = { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } };

export function TotalStatisticsProject() {
  const reducedMotion = useReducedMotion();
  const initial = reducedMotion ? false : "hidden";

  return (
    <div className="total-statistics-project">
      <motion.article
        className="total-statistics-summary"
        initial={initial}
        animate="visible"
        variants={enter}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <h1>SOCIAL MEDIA GROWTH</h1>
        <p>
          Through consistent and creative content, the Instagram dashboard&apos;s
          reach grew from 35.9K to 130.9K, with 300K+ views in 90 days,
          demonstrating the impact of strategic visual storytelling and timely
          marketing.
        </p>
      </motion.article>

      <motion.section
        className="total-statistics-analytics"
        aria-label="Instagram performance analytics"
        initial={initial}
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={enter}
        transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          src="/assets/projects/total-statistics/instagram-analytics.png"
          alt="Instagram insights showing 304,724 views over 90 days"
          width={1160}
          height={1464}
          sizes="(max-width: 480px) calc(100vw - 56px), 358px"
          priority
        />
      </motion.section>
      <GoBackButton />
    </div>
  );
}
