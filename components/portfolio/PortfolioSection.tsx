import { projects } from "@/data/projects";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { ProjectCard } from "./ProjectCard";
import { ProjectCounter } from "./ProjectCounter";
import { StatisticsCard } from "./StatisticsCard";
import { StickyBanner } from "./StickyBanner";

export function PortfolioSection() {
  const juari = projects.find((project) => project.slug === "juari");
  const brandExpo = projects.find((project) => project.slug === "brand-expo");
  const adfam = projects.find((project) => project.slug === "adfam");

  if (!juari || !brandExpo || !adfam) return null;

  return (
    <SectionWrapper
      className="portfolio-section"
      ariaLabel="Selected portfolio projects"
    >
      <StickyBanner />
      <div className="portfolio-section__content">
        <ProjectCounter />
        <StatisticsCard />
        <ProjectCard project={juari} />
        <ProjectCard project={brandExpo} />
        <ProjectCard project={adfam} />
      </div>
    </SectionWrapper>
  );
}
