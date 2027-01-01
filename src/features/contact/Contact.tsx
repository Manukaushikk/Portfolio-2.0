import { Download, Github, Linkedin, Mail } from "lucide-react";
import { Section, SectionHeader } from "@/components/Section";
import { Button } from "@/components/ui/button";
import { profile } from "@/config/profile";
import { Stage } from "@/scenes/Stage";

const external = { target: "_blank", rel: "noreferrer" } as const;

export function Contact() {
  return (
    <Section id="contact">
      <SectionHeader id="contact" title="Let’s build something meaningful." description={`Based in ${profile.location}. Email reaches me directly at ${profile.email}.`} />
      <div className="contact-actions" data-reveal>
        <Button label="Email" icon={<Mail aria-hidden />} href={`mailto:${profile.email}`} />
        <Button variant="secondary" label="LinkedIn" icon={<Linkedin aria-hidden />} href={profile.linkedin} {...external} />
        <Button variant="secondary" label="GitHub" icon={<Github aria-hidden />} href={profile.github} {...external} />
        <Button variant="secondary" label="Download Resume" icon={<Download aria-hidden />} href={profile.cv.href} download={profile.cv.fileName} />
      </div>
      <Stage id="contact" className="contact-stage" />
    </Section>
  );
}
