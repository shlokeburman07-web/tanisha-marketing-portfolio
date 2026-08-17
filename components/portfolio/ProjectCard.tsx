"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ProjectPreview } from "@/types/portfolio";

type ProjectCardProps = {
  project: ProjectPreview;
  imageCard?: boolean;
};

export function ProjectCard({ project, imageCard = false }: ProjectCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      className={`project-card project-card--${project.slug}${imageCard ? " project-card--image" : ""}`}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={reduceMotion ? undefined : { y: -2 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
    >
      {imageCard ? (
        <Link className="project-card__blueprint-link" href={project.href} aria-label={`${project.ctaLabel ?? "See all works"}: ${project.title}`}>
          <Image
            src={project.previewImage}
            alt={project.imageAlt}
            width={1174}
            height={790}
            sizes="(max-width: 480px) calc(100vw - 56px), 358px"
            className="project-card__blueprint"
          />
        </Link>
      ) : <><div className="project-card__visual">
        <Image
          src={project.previewImage}
          alt={project.imageAlt}
          width={1080}
          height={1080}
          sizes="(max-width: 480px) 168px, 176px"
          className="project-card__image"
        />
      </div>
      <div className="project-card__content">
        <h2>{project.title}</h2>
        <p>{project.description}</p>
        <Link className="project-card__link" href={project.href}>
          <span>{project.ctaLabel ?? "See all works"}</span>
          <ArrowRight aria-hidden="true" />
        </Link>
      </div>
      </>}
    </motion.article>
  );
}
