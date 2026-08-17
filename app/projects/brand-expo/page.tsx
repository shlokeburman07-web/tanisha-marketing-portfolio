import type { Metadata } from "next";
import { BrandExpoProject } from "@/components/projects/BrandExpoProject";
import { ProjectPageShell } from "@/components/projects/ProjectPageShell";

export const metadata: Metadata = {
  title: "Brand Expo 2025 | Tanisha Agarwal",
  description: "Brand Expo 2025 event branding and campaign work by Tanisha Agarwal.",
};

export default function BrandExpoPage() {
  return (
    <ProjectPageShell label="Brand Expo 2025 project">
      <BrandExpoProject />
    </ProjectPageShell>
  );
}
