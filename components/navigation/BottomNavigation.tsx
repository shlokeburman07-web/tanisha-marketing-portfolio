"use client";

import { FileText, Heart, Mail, MessageCircle, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const LIKE_STORAGE_KEY = "tanisha-portfolio-likes";

export function BottomNavigation() {
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const stored = Number.parseInt(localStorage.getItem(LIKE_STORAGE_KEY) ?? "0", 10);
      if (Number.isFinite(stored) && stored > 0) setLikes(stored);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  function handleLike() {
    if (locked) return;

    const nextLikes = likes + 1;
    setLikes(nextLikes);
    setLiked(true);
    setLocked(true);
    localStorage.setItem(LIKE_STORAGE_KEY, String(nextLikes));
    window.setTimeout(() => setLocked(false), 700);
  }

  return (
    <motion.nav
      aria-label="Quick contact navigation"
      className="bottom-navigation"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <a
        className="bottom-navigation__item"
        href="https://wa.me/917679220658"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <span>Whatsapp</span>
        <MessageCircle aria-hidden="true" />
      </a>

      <a className="bottom-navigation__item" href="tel:+917679220658" aria-label="Call Tanisha">
        <span>Call</span>
        <Phone aria-hidden="true" />
      </a>

      <a
        className="bottom-navigation__item bottom-navigation__item--active"
        href="mailto:tanisha.agarwal25mh@ibsindia.org"
        aria-label="Email Tanisha"
      >
        <span>Mail</span>
        <span className="bottom-navigation__active-icon">
          <Mail aria-hidden="true" />
        </span>
      </a>

      <motion.button
        type="button"
        className="bottom-navigation__item bottom-navigation__like"
        onClick={handleLike}
        whileTap={{ scale: 0.88 }}
        aria-label={`Like this portfolio. ${likes} likes`}
        aria-pressed={liked}
      >
        <span>Like</span>
        <span className="bottom-navigation__heart">
          <motion.span
            className="bottom-navigation__heart-icon"
            animate={liked ? { scale: [1, 1.32, 0.92, 1] } : { scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Heart aria-hidden="true" fill={liked ? "currentColor" : "none"} />
          </motion.span>
          <span className="bottom-navigation__count" aria-hidden="true">{likes}</span>
        </span>
      </motion.button>

      <a
        className="bottom-navigation__item"
        href="https://drive.google.com/drive/folders/1Eirms3dVjoJ-q5JwDL9adCSbvZhDfhuk"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open CV"
      >
        <span>CV</span>
        <FileText aria-hidden="true" />
      </a>
    </motion.nav>
  );
}
