import type { ReactNode } from "react";

type SectionWrapperProps = {
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
};

export function SectionWrapper({
  children,
  className = "",
  ariaLabel,
}: SectionWrapperProps) {
  return (
    <section className={`section-wrapper ${className}`} aria-label={ariaLabel}>
      {children}
    </section>
  );
}
