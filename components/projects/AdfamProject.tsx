"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { GoBackButton } from "./GoBackButton";

type Campaign = {
  title: string;
  description: string;
  image: string;
  alt: string;
  width: number;
  height: number;
};

const campaigns: Campaign[][] = [
  [
    {
      title: "Tribute to Piyush Pandey × Fevicol",
      description:
        "This tribute poster was created to honor marketing legend Piyush Pandey, using Fevicol’s iconic tagline and visual identity to reflect his lasting influence on Indian advertising.\n\nThe creative received 9,087 views, demonstrating the impact of emotionally driven and strategically crafted brand communication.",
      image: "/assets/projects/adfam/piyush-pandey-fevicol.jpg",
      alt: "Tribute to Piyush Pandey created for Fevicol",
      width: 960,
      height: 1280,
    },
    {
      title: "Raksha Bandhan × Zomato",
      description:
        "This creative integrates Zomato with Raksha Bandhan by highlighting how the brand helps deliver gifts and love across distances.\n\nBy connecting the festival’s emotion with Zomato’s core service, the poster achieved 9,639 views, demonstrating the impact of relevant and timely brand storytelling.",
      image: "/assets/projects/adfam/raksha-bandhan-zomato.jpg",
      alt: "Raksha Bandhan campaign concept for Zomato",
      width: 1080,
      height: 1350,
    },
  ],
  [
    {
      title: "Maha Shivratri × Dabur Honey",
      description:
        "This creative integrates Dabur Honey with Maha Shivratri by using streams of honey to form Lord Shiva’s sacred Tripundra, symbolizing purity, devotion, and spiritual offerings. The concept aligns Dabur Honey’s natural purity with the festival’s essence, and the poster received 2,583 views, demonstrating audience engagement through thoughtful and culturally relevant brand storytelling.",
      image: "/assets/projects/adfam/mahashivratri.png",
      alt: "Maha Shivratri campaign concept for Dabur Honey",
      width: 1440,
      height: 1850,
    },
    {
      title: "Ganesh Chaturthi × Kalyan Jewellers",
      description:
        "This creative integrates Kalyan Jewellers with Ganesh Chaturthi by portraying Lord Ganesha through a jewellery pendant, symbolizing the brand’s craftsmanship, tradition, and elegance.\n\nThe concept connects the festive spirit with Kalyan’s premium identity, and the poster received 9,927 views, reflecting strong audience engagement through meaningful brand storytelling.",
      image: "/assets/projects/adfam/ganesh-chaturthi.jpg",
      alt: "Ganesh Chaturthi campaign concept for Kalyan Jewellers",
      width: 1080,
      height: 1350,
    },
  ],
  [
    {
      title: "Navratri × Sabyasachi",
      description:
        "This creative integrates Sabyasachi with Navratri by showcasing a Garba dancer draped in the brand’s signature craftsmanship, celebrating elegance, tradition, and Indian heritage.\n\nThe concept aligns Sabyasachi’s premium ethnic fashion with the festive spirit of Navratri, and the poster received 8,905 views, demonstrating strong audience engagement through culturally relevant brand storytelling.",
      image: "/assets/projects/adfam/navratri-sabyasachi.jpg",
      alt: "Navratri campaign concept for Sabyasachi",
      width: 1080,
      height: 1440,
    },
    {
      title: "Independence Day × PhonePe",
      description:
        "This creative integrates PhonePe with India’s Independence Day by reimagining the QR code in the colors of the Indian flag, symbolizing the nation’s journey toward digital freedom and seamless cashless payments.\n\nThe concept aligns patriotism with PhonePe’s vision of empowering Digital India, and the poster received 12.6K views, reflecting strong audience engagement through relevant and impactful brand storytelling.",
      image: "/assets/projects/adfam/independence-day-phonepe.jpg",
      alt: "Independence Day campaign concept for PhonePe",
      width: 1080,
      height: 1350,
    },
  ],
];

const enter = { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } };

export function AdfamProject() {
  const reducedMotion = useReducedMotion();
  const initial = reducedMotion ? false : "hidden";

  return (
    <div className="adfam-project">
      {campaigns.map((group, groupIndex) => (
        <section className="adfam-screen" aria-label={`ADFAM campaign work, set ${groupIndex + 1}`} key={groupIndex}>
          <div className="adfam-screen__cards">
            {group.map((campaign, campaignIndex) => (
              <motion.article
                className="adfam-campaign-card"
                key={campaign.title}
                initial={initial}
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                variants={enter}
                transition={{
                  duration: 0.5,
                  delay: campaignIndex * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={reducedMotion ? undefined : { y: -2 }}
              >
                <div className="adfam-campaign-card__visual">
                  <Image
                    src={campaign.image}
                    alt={campaign.alt}
                    width={campaign.width}
                    height={campaign.height}
                    sizes="(max-width: 480px) 46vw, 180px"
                    unoptimized
                  />
                </div>
                <div className="adfam-campaign-card__copy">
                  <h2>{campaign.title}</h2>
                  {campaign.description.split("\n\n").map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
          <p className="adfam-scroll-cue" aria-hidden="true">Scroll down</p>
        </section>
      ))}
      <GoBackButton />
    </div>
  );
}
