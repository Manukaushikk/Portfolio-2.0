import type { ClientProject } from "./data";
import { ProjectDetails } from "./ProjectDetails";

/** Private work has no screens to show, so it is told through the workflow it supports. */
export function ClientProjectItem({ project }: { project: ClientProject }) {
  return (
    <article className="client-project">
      <div data-reveal><ProjectDetails project={project} /></div>
      <ol className="workflow" aria-label={`Simplified workflow of ${project.name}`} data-reveal>
        {project.workflow.map(({ step, detail }) => (
          <li key={step}><strong>{step}</strong><span>{detail}</span></li>
        ))}
      </ol>
    </article>
  );
}
