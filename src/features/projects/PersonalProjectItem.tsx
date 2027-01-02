import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useThemePreference } from "@/hooks/useThemePreference";
import type { PersonalProject } from "./data";
import { ProjectDetails } from "./ProjectDetails";

const external = { target: "_blank", rel: "noreferrer" } as const;

/** Layered captures of the live app, matched to the theme of this site. */
export function PersonalProjectItem({ project }: { project: PersonalProject }) {
  const { theme } = useThemePreference();
  const { screenAlt } = project;
  return (
    <article className="personal-project">
      <div className="screens">
        <img src={project.screens.desktop[theme]} alt={typeof screenAlt === "string" ? screenAlt : screenAlt[theme]} width={1440} height={900} loading="lazy" decoding="async" className="screen-desktop" />
        <img src={project.screens.mobile[theme]} alt="" data-depth="36" width={585} height={1170} loading="lazy" decoding="async" className="screen-mobile" />
      </div>
      <div className="personal-project-copy" data-reveal>
        <ProjectDetails project={project} />
        <div className="project-actions">
          <Button variant="secondary" label={`Live site: ${project.name}`} icon={<ExternalLink aria-hidden />} href={project.liveUrl} {...external}>Live site</Button>
          <Button variant="tertiary" label={`Code: ${project.name} on GitHub`} icon={<Github aria-hidden />} href={project.codeUrl} {...external}>Code</Button>
        </div>
      </div>
    </article>
  );
}
