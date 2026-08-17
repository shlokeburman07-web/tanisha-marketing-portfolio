import type { Metadata } from "next";
import { ProjectPageShell } from "@/components/projects/ProjectPageShell";
import { TotalStatisticsProject } from "@/components/projects/TotalStatisticsProject";

export const metadata: Metadata = {
  title: "Social Media Growth | Tanisha Agarwal",
  description: "Instagram reach and social media growth by Tanisha Agarwal.",
};

export default function TotalStatisticsPage() {
  return (
    <ProjectPageShell label="Social media growth statistics">
      <TotalStatisticsProject />
    </ProjectPageShell>
  );
}
