import { Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/config/profile";
import { BrandMark } from "@/components/BrandMark";

const links = [
  { label: "Email", icon: Mail, href: `mailto:${profile.email}` },
  { label: "LinkedIn", icon: Linkedin, href: profile.linkedin.href },
  { label: "GitHub", icon: Github, href: profile.github },
];

export function SiteFooter() {
  return (
    <footer className="section-rule">
      <div className="page-shell flex flex-col gap-4 py-6 text-sm tracking-[0.01em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2"><BrandMark className="size-7 text-foreground" /> <span>© {new Date().getFullYear()} {profile.name} <span className="mx-2 text-primary">/</span>Frontend developer</span></p>
        <ul className="flex flex-wrap gap-1">
          {links.map(({ label, icon: Icon, href }) => (
            <li key={label}>
              <Button
                variant="tertiary"
                size="sm"
                className="max-sm:!px-2"
                label={label}
                icon={<Icon aria-hidden />}
                href={href}
                {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
              />
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
