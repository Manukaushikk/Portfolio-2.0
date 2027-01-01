import profileImage from "@/assets/profile.webp";
import { Section, SectionHeader } from "@/components/Section";
import { profile } from "@/config/profile";
import { Stage } from "@/scenes/Stage";

const practices = [
  { title: "Build once, reuse with intent", detail: "Shared components, forms and dashboards keep product modules consistent across teams." },
  { title: "Make access part of the interface", detail: "Cognito sign-in, protected routes and role-based access decide what each person sees." },
  { title: "Connect the whole workflow", detail: "REST and GraphQL bring claims, remittance and patient data into one place." },
  { title: "Care about the edges", detail: "Responsive layouts and cross-browser fixes hold up on real devices." },
] as const;

export function About() {
  return (
    <Section id="about">
      <div className="about-intro">
        <div>
          <SectionHeader id="about" title="Clear interfaces for complicated healthcare work" />
          <div className="prose" data-reveal>
            <p className="lead">I’m a React.js frontend developer with nearly 3 years of experience building scalable, HIPAA-compliant healthcare web applications.</p>
            <p>I joined Chetu, Inc. in Noida as an intern in April 2024 and became a software developer that September. Claims, remittance and patient records are dense by nature. My job is to turn them into screens that people can read, trust and act on.</p>
          </div>
        </div>
        <figure className="about-structure">
          <Stage id="about" />
          <figcaption>Every structure on this page is assembled from the same 168 parts. I build interfaces that way too: 15 reusable components, shared by 3 product teams.</figcaption>
        </figure>
      </div>
      <div className="about-detail">
        <div className="portrait" data-reveal>
          <img src={profileImage} alt={`${profile.name} seated at a café table, looking to one side`} width={640} height={800} loading="lazy" />
        </div>
        <dl className="practices">
          {practices.map(({ title, detail }) => (
            <div key={title} data-reveal><dt>{title}</dt><dd>{detail}</dd></div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
