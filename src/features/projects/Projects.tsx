import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/Section";
import { personalProjects, projects } from "./data";
import { PersonalProjectItem } from "./PersonalProjectItem";
import { HealthcareCaseStudy } from "./HealthcareCaseStudy";

type ProjectFilter = "all" | "healthcare" | "personal";

const filters: readonly { id: ProjectFilter; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "healthcare", label: "Healthcare" },
  { id: "personal", label: "Personal" },
];

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const showHealthcare = filter !== "personal";
  const showPersonal = filter !== "healthcare";

  return (
    <Section id="projects" title="Selected work" description="Healthcare product work from my role at Chetu, alongside personal projects I can share publicly.">
      <div className="project-filter-row">
        <p className="eyebrow text-muted-foreground">Browse by context</p>
        <div className="project-filters" role="group" aria-label="Filter selected work">
          {filters.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)} className="project-filter focus-ring">
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="project-results" aria-live="polite">
        {showHealthcare && <HealthcareCaseStudy project={projects[0]} relatedProject={projects[1]} />}

        {showPersonal && (
          <section className="personal-work">
            <div className="personal-work-heading">
              <div><p className="eyebrow text-primary">Personal · Public</p><h3 className="display-type mt-2 text-3xl">Built outside the day job</h3></div>
              <ArrowUpRight aria-hidden className="mb-1 size-5 text-primary" />
            </div>
            <div className="grid gap-12 md:grid-cols-2 md:gap-8">
              {personalProjects.map((project) => <PersonalProjectItem key={project.name} project={project} />)}
            </div>
          </section>
        )}
        <p className="sr-only">{filter === "all" ? "Showing all selected work" : `Showing ${filter} work`}</p>
      </div>
    </Section>
  );
}
