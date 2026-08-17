"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function StatisticsCard() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      className="statistics-card"
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={reduceMotion ? undefined : { y: -2 }}
      viewport={{ once: true, amount: 0.55 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="statistics-card__visual">
        <Image
          className="statistics-card__image"
          src="/assets/projects/total-statistics/reach-growth.png"
          alt="Instagram reach growth from January to August"
          width={934}
          height={490}
          sizes="(max-width: 480px) 170px, 178px"
        />
      </div>
      <div className="statistics-card__content">
        <h2>SOCIAL MEDIA GROWTH</h2>
        <p>Instagram reach grew to 130.9K, with 300K+ views in 90 days.</p>
        <Link className="statistics-card__link" href="/projects/total-statistics">
          <span>See all works</span>
          <ArrowRight aria-hidden="true" />
        </Link>
      </div>
    </motion.article>
  );
}
