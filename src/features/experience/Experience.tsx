import { Section } from "@/components/Section";
import { roles } from "./data";

export function Experience() {
  return (
    <Section id="experience" title="Experience" description="Growing responsibility at Chetu, contributing to enterprise healthcare applications.">
      <div>
        {roles.map((role, index) => (
          <article key={role.position} className="experience-row grid gap-4 py-7 first:pt-0 md:grid-cols-[minmax(9rem,0.35fr)_minmax(0,1fr)] md:gap-10">
            <header>
              <p className="eyebrow text-primary">{index === 0 ? "Current role" : "Earlier role"}</p>
              <h3 className="mt-2 text-lg font-medium leading-snug">{role.position}</h3>
              <p className="mt-1 text-sm">{role.company}</p>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">{role.duration}<br />{role.location}</p>
            </header>

            <ul className="space-y-3 leading-6 text-muted-foreground">
              {role.highlights.map((highlight) => (
                <li key={highlight} className="grid grid-cols-[0.7rem_minmax(0,1fr)] gap-2 text-sm"><span className="text-primary">↗</span><span>{highlight}</span></li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
