import { Section } from "@/components/Section";
import { certifications, degree } from "./data";

export function Education() {
  return (
    <Section id="education" title="Education">
      <div className="grid gap-8 md:grid-cols-[1fr_0.8fr]">
       <article className="space-y-2">
        <p className="eyebrow text-primary">Degree · {degree.years}</p>
        <h3 className="display-type mt-3 text-3xl leading-tight">{degree.title}</h3>
        <p className="text-sm leading-6 text-muted-foreground">{degree.institute}</p>
       </article>
       <div>
        <h3 className="eyebrow mb-3 text-muted-foreground">Certifications</h3>
        <ul className="divide-y border-y">
        {certifications.map((certification) => (
          <li key={certification} className="py-3 text-sm">
            {certification}
          </li>
        ))}
        </ul>
       </div>
      </div>
    </Section>
  );
}
