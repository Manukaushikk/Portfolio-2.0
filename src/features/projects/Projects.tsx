import { Section, SectionHeader } from "@/components/Section";
import { Stage } from "@/scenes/Stage";
import { ClientProjectItem } from "./ClientProjectItem";
import { PersonalProjectItem } from "./PersonalProjectItem";
import { clientProjects, personalProjects } from "./data";

export function Projects() {
  return (
    <Section id="projects">
      <div className="projects-intro">
        <SectionHeader id="projects" title="From claims disputes to dinner ideas" description="Two healthcare platforms built for Chetu’s clients, and three personal apps you can open right now." />
        <Stage id="projects" />
      </div>
      <p className="projects-note" data-reveal>The healthcare platforms are private client work, so there are no public screens, code or demos. The diagrams show a simplified workflow.</p>
      {clientProjects.map((project) => <ClientProjectItem key={project.name} project={project} />)}
      {personalProjects.map((project) => <PersonalProjectItem key={project.name} project={project} />)}
    </Section>
  );
}
