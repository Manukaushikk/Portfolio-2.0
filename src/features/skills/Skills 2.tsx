import { Section } from "@/components/Section";
import LayersFigure from "./LayersFigure";
import { skillGroups } from "./data";

export function Skills() {
  return (
    <Section id="skills" title="Technical range" description="Tools and technologies used across the work, grouped by how they serve the product.">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(12rem,0.42fr)] lg:gap-10">
        <dl>
          {skillGroups.map((group) => (
            <div key={group.title} className="skill-row">
              <dt className="text-sm font-medium">{group.title}</dt>
              <dd className="skill-list text-sm text-muted-foreground">
                {group.items.map((item) => <span key={item}>{item}</span>)}
              </dd>
            </div>
          ))}
        </dl>
        <aside className="hairline-panel self-start border-t pt-3 lg:sticky lg:top-24" aria-label="Frontend architecture illustration">
          <LayersFigure />
          <h3 className="mt-4 text-sm font-medium">Keep the layers clear.</h3>
          <p className="mt-1 max-w-xs text-sm leading-6 text-muted-foreground">
            Components, application state, and data should work together without blurring their responsibilities.
          </p>
        </aside>
      </div>
    </Section>
  );
}
