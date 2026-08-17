"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { GoBackButton } from "./GoBackButton";

const assets = {
  logo: "/assets/projects/juari/juari-logo.png",
  spot: "/assets/projects/juari/spot-the-juari.png",
  badge: "/assets/projects/juari/juari-badge-j.png",
  viaMoka: "/assets/projects/juari/via-moka-chip.png",
  juariChip: "/assets/projects/juari/juari-chip.png",
  mainFlex: "/assets/projects/juari/main-flex.png",
  sponsors: "/assets/projects/juari/sponsors-flex.png",
  checkerboard: "/assets/projects/juari/checkerboard.png",
  rolldown: "/assets/projects/juari/sponsors-rolldown.png",
};

const enter = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

export function JuariProject() {
  const reducedMotion = useReducedMotion();
  const initial = reducedMotion ? false : "hidden";

  return (
    <div className="juari-project">
      <motion.article
        className="juari-summary"
        initial={initial}
        animate="visible"
        variants={enter}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <h1>JUARI: HAWAI THEME</h1>
        <p>
          During my junior year, I served as the Digital POC for JUARI, Club
          Admire&apos;s flagship event, leading its complete digital branding.
        </p>
        <p>
          I designed the JUARI logo, event posters, badges, checkerboard, flexes,
          promotional creatives, and other digital assets, creating a cohesive
          visual identity throughout the event.
        </p>
        <p>
          Managing the digital execution of a flagship event at an early stage
          of my journey strengthened my skills in branding, creative direction,
          and campaign execution.
        </p>
      </motion.article>

      <motion.section
        className="juari-collage"
        aria-label="JUARI identity and campaign assets"
        initial={initial}
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={enter}
        transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image className="juari-collage__logo" src={assets.logo} alt="JUARI 15 event logo" width={1080} height={1080} />
        <Image className="juari-collage__spot" src={assets.spot} alt="Spot the JUARI campaign poster" width={1080} height={1440} />
        <Image className="juari-collage__badge" src={assets.badge} alt="JUARI J badge" width={1080} height={1080} />
        <Image className="juari-collage__moka" src={assets.viaMoka} alt="Via Moka campaign chip" width={1695} height={1718} />
        <Image className="juari-collage__chip" src={assets.juariChip} alt="JUARI campaign chip" width={1695} height={1718} />
      </motion.section>

      <motion.section
        className="juari-gallery"
        aria-label="JUARI event posters and sponsor artwork"
        initial={initial}
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
        variants={enter}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="juari-gallery__left">
          <Image src={assets.mainFlex} alt="JUARI main event poster" width={2048} height={2048} />
          <Image src={assets.checkerboard} alt="JUARI checkerboard artwork" width={2048} height={2048} />
          <Image src={assets.sponsors} alt="JUARI sponsors poster" width={2048} height={2048} />
        </div>
        <Image className="juari-gallery__rolldown" src={assets.rolldown} alt="JUARI sponsor rolldown" width={409} height={2048} />
      </motion.section>
      <GoBackButton />
    </div>
  );
}
