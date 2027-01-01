import { Section, SectionHeader } from "@/components/Section";
import { TagList } from "@/components/TagList";
import { Education } from "@/features/education/Education";
import { Stage } from "@/scenes/Stage";
import { roles, type Role } from "./data";

function RoleItem({ role }: { role: Role }) {
  return (
    <li className="role">
      <header data-reveal>
        <h3 className="title">{role.position}</h3>
        <p className="muted">
          {role.company}, {role.location}<br />
          <time dateTime={role.start.iso}>{role.start.label}</time> to {role.end.iso ? <time dateTime={role.end.iso}>{role.end.label}</time> : role.end.label.toLowerCase()}
        </p>
      </header>
      <dl className="highlights">
        {role.highlights.map(({ lead, text }) => (
          <div key={lead} data-reveal><dt>{lead}</dt><dd>{text}</dd></div>
        ))}
      </dl>
      <TagList label={`Technologies used as ${role.position}`} items={role.technologies} />
    </li>
  );
}

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeader id="experience" title="From intern to software developer at Chetu" />
      <div className="experience-grid">
        <div className="experience-aside"><Stage id="experience" /></div>
        <ol className="roles">{roles.map((role) => <RoleItem key={role.position} role={role} />)}</ol>
      </div>
      <Education />
    </Section>
  );
}
