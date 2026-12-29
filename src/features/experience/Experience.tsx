import { ChevronDown } from "lucide-react";
import { Section } from "@/components/Section";
import { roles } from "./data";

export function Experience() {
  return (
    <Section id="experience" title="Experience" description="Growing responsibility at Chetu, contributing to enterprise healthcare applications.">
      <ol className="career-timeline">
        {roles.map((role, index) => (
          <li key={role.position} className="career-timeline-entry">
            <span className="career-timeline-marker" aria-hidden="true" />
            <details className="career-entry" open={index === 0}>
              <summary>
                <ChevronDown aria-hidden className="career-entry-toggle" />
                <span className="career-entry-label">{index === 0 ? "Current role" : "Earlier role"}</span>
                <span className="career-entry-title">{role.position}</span>
                <span className="career-entry-meta">{role.company} <span aria-hidden="true">·</span> {role.duration}</span>
                <span className="career-entry-location">{role.location}</span>
              </summary>
              <ul className="career-entry-highlights">
                {role.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            </details>
          </li>
        ))}
      </ol>
    </Section>
  );
}
