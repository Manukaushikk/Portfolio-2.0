import type { ReactNode } from "react";
import type { SectionId } from "@/config/navigation";

interface SectionProps {
  id: SectionId;
  title: string;
  description?: string;
  children: ReactNode;
}

/** Renders a numbered, labelled portfolio section with a consistent editorial layout. */
export function Section({ id, title, description, children }: SectionProps) {
  const sectionNumber = String(["about", "experience", "projects", "skills", "approach", "education", "contact"].indexOf(id) + 1).padStart(2, "0");
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="section-rule scroll-mt-16">
      <div className="page-shell section-layout">
        <header className="section-kicker">
          <p className="eyebrow text-primary">{sectionNumber} / 07</p>
          <h2 id={`${id}-title`} className="section-title">
            {title}
          </h2>
          {description && <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">{description}</p>}
        </header>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
