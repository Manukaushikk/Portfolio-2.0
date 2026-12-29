import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/Section";

const practices = [
  {
    number: "01",
    title: "Build once. Reuse with intent.",
    detail: "Shared React components, forms, and dashboards keep interfaces consistent across product modules and teams.",
  },
  {
    number: "02",
    title: "Make access part of the interface.",
    detail: "AWS Cognito authentication, protected routes, and role-based access support distinct healthcare user roles.",
  },
  {
    number: "03",
    title: "Connect the whole workflow.",
    detail: "REST and GraphQL integrations bring claims, remittance, patient, and reporting data into useful product experiences.",
  },
  {
    number: "04",
    title: "Care about the edges.",
    detail: "Responsive layouts and cross-browser fixes help a shared interface hold together across screens and environments.",
  },
] as const;

export function Approach() {
  return (
    <Section id="approach" title="Why hire me" description="Practical React engineering for complex products, built through close work with product, backend, and QA teams.">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_12rem]">
        <div>
          {practices.map((practice) => (
            <article key={practice.number} className="approach-item grid gap-4 sm:grid-cols-[3rem_minmax(0,1fr)]">
              <p className="eyebrow text-primary">{practice.number}</p>
              <div>
                <h3 className="text-lg font-medium tracking-tight">{practice.title}</h3>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">{practice.detail}</p>
              </div>
            </article>
          ))}
        </div>
        <aside className="self-start border-l border-primary pl-4">
          <p className="eyebrow text-primary">Working focus</p>
          <p className="display-type mt-3 text-2xl leading-tight">Reliable systems, made easier to use.</p>
          <a href="/projects" className="focus-ring editorial-link mt-6 text-xs">See the work <ArrowUpRight aria-hidden className="size-3.5" /></a>
        </aside>
      </div>
    </Section>
  );
}
