import { TagList } from "@/components/TagList";
import type { ClientProject, PersonalProject } from "./data";

/** The facts every project shares, whatever its layout. */
export function ProjectDetails({ project }: { project: ClientProject | PersonalProject }) {
  return (
    <>
      <h3 className="title">{project.name}</h3>
      <p className="lead">{project.summary}</p>
      <dl className="facts">
        <div><dt>My part</dt><dd>{project.contribution}</dd></div>
        <div><dt>Features</dt><dd><ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></dd></div>
        <div><dt>Built with</dt><dd><TagList label={`Technologies used in ${project.name}`} items={project.technologies} /></dd></div>
      </dl>
    </>
  );
}
