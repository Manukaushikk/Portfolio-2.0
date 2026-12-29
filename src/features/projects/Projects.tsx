import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/Section";
import { personalProjects, projects } from "./data";
import { PersonalProjectItem } from "./PersonalProjectItem";
import { HealthcareCaseStudy } from "./HealthcareCaseStudy";

export function Projects() {
  return (
    <Section id="projects" title="Selected work" description="Healthcare product work from my role at Chetu, alongside personal projects I can share publicly.">
      <HealthcareCaseStudy project={projects[0]} relatedProject={projects[1]} />

      <div className="mt-12 border-t border-[var(--rule)] pt-6">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div><p className="eyebrow text-primary">Personal · Public</p><h3 className="display-type mt-2 text-3xl">Built outside the day job</h3></div>
          <ArrowUpRight aria-hidden className="mb-1 size-5 text-primary" />
        </div>
        <div className="grid gap-12 md:grid-cols-2 md:gap-8">
        {personalProjects.map((project) => (
          <PersonalProjectItem key={project.name} project={project} />
        ))}
        </div>
      </div>
    </Section>
  );
}
