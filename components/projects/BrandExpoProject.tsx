"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { GoBackButton } from "./GoBackButton";

const assets = {
  flex: "/assets/projects/brand-expo/event-flex.png",
  poster: "/assets/projects/brand-expo/poster.png",
  talk: "/assets/projects/brand-expo/brand-talk.png",
  checkerboard: "/assets/projects/brand-expo/checkerboard.png",
  sponsors: "/assets/projects/brand-expo/sponsors.png",
};

const enter = { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } };

export function BrandExpoProject() {
  const reducedMotion = useReducedMotion();
  const initial = reducedMotion ? false : "hidden";

  return (
    <div className="brand-expo-project">
      <motion.article className="brand-expo-summary" initial={initial} animate="visible" variants={enter} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
        <h1>BRAND EXPO: 2025</h1>
        <p>I managed the digital branding for Brand Expo 2025, creating the event&apos;s visual identity across both online and offline touchpoints.</p>
        <p>My work included designing the official logo, sponsor creatives, flexes, checkerboard, promotional posters, and branded reels for partner brands.</p>
        <p>This project highlights my skills in branding, visual communication, and end-to-end digital campaign execution.</p>
      </motion.article>

      <motion.section className="brand-expo-showcase" aria-label="Brand Expo campaign work" initial={initial} whileInView="visible" viewport={{ once: true, amount: 0.12 }} variants={enter} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
        <Image className="brand-expo-showcase__flex" src={assets.flex} alt="Brand Expo, IBS MUN and Sankriya event flex" width={3840} height={768} />
        <div className="brand-expo-showcase__posters">
          <Image src={assets.poster} alt="Brand Expo 2025 poster" width={1080} height={1350} />
          <Image src={assets.talk} alt="Brand Talk speaker poster" width={600} height={750} />
        </div>
      </motion.section>

      <motion.section className="brand-expo-gallery" aria-label="Brand Expo sponsor artwork" initial={initial} whileInView="visible" viewport={{ once: true, amount: 0.12 }} variants={enter} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
        <Image src={assets.checkerboard} alt="Brand Expo checkerboard branding" width={1600} height={1600} />
        <Image src={assets.sponsors} alt="Brand Expo sponsors artwork" width={1080} height={1350} />
      </motion.section>
      <GoBackButton />
    </div>
  );
}
