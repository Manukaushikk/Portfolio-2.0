import type { ReactNode } from "react";
import type { SectionId } from "@/config/navigation";

interface SectionHeaderProps {
  id: SectionId;
  title: string;
  description?: string;
}

/** A heading that rises from behind its own baseline, with an optional introduction. */
export function SectionHeader({ id, title, description }: SectionHeaderProps) {
  return (
    <header className="section-header">
      <h2 id={`${id}-title`} className="section-title"><span data-heading>{title}</span></h2>
      {description && <p data-reveal className="section-description">{description}</p>}
    </header>
  );
}

/** A portfolio section. It can take focus so keyboard users land where a link sends them. */
export function Section({ id, children }: { id: SectionId; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} tabIndex={-1} className={`section section-${id}`}>
      <div className="shell">{children}</div>
    </section>
  );
}
