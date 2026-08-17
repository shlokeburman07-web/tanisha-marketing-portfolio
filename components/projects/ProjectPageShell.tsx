import type { ReactNode } from "react";
import { FixedHeader } from "@/components/layout/FixedHeader";
import { BottomNavigation } from "@/components/navigation/BottomNavigation";

type ProjectPageShellProps = {
  children: ReactNode;
  label: string;
};

export function ProjectPageShell({ children, label }: ProjectPageShellProps) {
  return (
    <main className="site-shell project-page-shell">
      <FixedHeader />
      <div className="project-page" aria-label={label}>
        {children}
      </div>
      <BottomNavigation />
    </main>
  );
}
