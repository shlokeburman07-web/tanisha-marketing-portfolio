import type { Metadata } from "next";
import { JuariProject } from "@/components/projects/JuariProject";
import { ProjectPageShell } from "@/components/projects/ProjectPageShell";

export const metadata: Metadata = {
  title: "JUARI 15.0 | Tanisha Agarwal",
  description: "JUARI 15.0 event branding and campaign work by Tanisha Agarwal.",
};

export default function JuariPage() {
  return (
    <ProjectPageShell label="JUARI 15.0 project">
      <JuariProject />
    </ProjectPageShell>
  );
}
