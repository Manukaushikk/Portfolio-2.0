import { ExternalLink, Github } from "lucide-react";
import { TagList } from "@/components/TagList";
import { Button } from "@/components/ui/button";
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
        <img src={project.image} alt={project.imageAlt} width={960} height={600} loading="lazy" className="w-full" />
      </a>

      <h4 className="text-lg font-semibold">{project.name}</h4>
      <p className="leading-relaxed text-muted-foreground">{project.summary}</p>
      <TagList label={`Technologies used in ${project.name}`} items={project.technologies} />

      <div className="mt-auto flex flex-wrap gap-3 pt-2">
        <Button asChild size="sm">
          <a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`Live demo of ${project.name}`}>
            <ExternalLink aria-hidden />
            Live demo
          </a>
        </Button>
        <Button asChild size="sm" variant="outline">
          <a href={project.codeUrl} target="_blank" rel="noreferrer" aria-label={`Source code of ${project.name}`}>
            <Github aria-hidden />
            Code
          </a>
        </Button>
      </div>
    </article>
  );
}
