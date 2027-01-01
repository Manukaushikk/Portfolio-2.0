import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/config/profile";

const links = [
  { label: "Email", icon: Mail, href: `mailto:${profile.email}` },
  { label: "LinkedIn", icon: Linkedin, href: profile.linkedin },
  { label: "GitHub", icon: Github, href: profile.github },
] as const;

type ContactLabel = (typeof links)[number]["label"];

/** Direct contact links, shared by the hero, menu and footer. */
export function ContactLinks({ only }: { only?: readonly ContactLabel[] }) {
  return (
    <ul className="contact-links">
      {links.filter(({ label }) => !only || only.includes(label)).map(({ label, icon: Icon, href }) => (
        <li key={label}>
          <a href={href} className="link" {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}>
            <Icon aria-hidden />{label}
          </a>
        </li>
      ))}
    </ul>
  );
}
