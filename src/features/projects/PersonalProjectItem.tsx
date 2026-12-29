import { ExternalLink, Github } from "lucide-react";
import { TagList } from "@/components/TagList";
import type { PersonalProject } from "./data";

export function PersonalProjectItem({ project }: { project: PersonalProject }) {
  return (
    <article className="flex flex-col gap-4">
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noreferrer"
        tabIndex={-1}
        aria-hidden
        className="block overflow-hidden rounded-xl border transition-colors hover:border-primary"
      >
        <img src={project.image} alt={project.imageAlt} width={960} height={600} loading="eager" className="w-full" />
      </a>

      <h4 className="text-lg font-semibold">{project.name}</h4>
      <p className="leading-relaxed text-muted-foreground">{project.summary}</p>
      <TagList label={`Technologies used in ${project.name}`} items={project.technologies} />

      <div className="mt-auto flex flex-wrap gap-3 pt-2">
        <a className="project-action project-action-primary focus-ring" href={project.liveUrl} target="_blank" rel="noreferrer">
          <ExternalLink aria-hidden /> Live demo
        </a>
        <a className="project-action project-action-secondary focus-ring" href={project.codeUrl} target="_blank" rel="noreferrer">
          <Github aria-hidden /> Code
        </a>
      </div>
    </article>
  );
}
