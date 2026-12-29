import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/Section";
import { TagList } from "@/components/TagList";
import { personalProjects, projects } from "./data";
import { PersonalProjectItem } from "./PersonalProjectItem";

export function Projects() {
  return (
    <Section id="projects" title="Selected work" description="Healthcare product work from my role at Chetu, alongside personal projects I can share publicly.">
      <div>
        <p className="eyebrow mb-1 text-primary">Professional · Healthcare</p>
        {projects.map((project, index) => (
          <article key={project.name} className="project-feature">
            <div><span className="project-index">0{index + 1}</span><p className="eyebrow mt-3 text-muted-foreground">Chetu, Inc.</p></div>
            <div>
              <h3 className="max-w-2xl text-2xl font-medium tracking-tight sm:text-3xl">{project.name}</h3>
              <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">{project.summary}</p>
              <div className="mt-5"><TagList label={`Technologies used in ${project.name}`} items={project.technologies} /></div>
            </div>
          </article>
        ))}
      </div>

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
