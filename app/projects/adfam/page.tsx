import type { Metadata } from "next";
import { AdfamProject } from "@/components/projects/AdfamProject";
import { ProjectPageShell } from "@/components/projects/ProjectPageShell";

export const metadata: Metadata = {
  title: "ADFAM | Tanisha Agarwal",
  description: "Festival marketing and branding concepts by Tanisha Agarwal.",
};

export default function AdfamProjectPage() {
  return (
    <ProjectPageShell label="ADFAM marketing and branding projects">
      <AdfamProject />
    </ProjectPageShell>
  );
}
