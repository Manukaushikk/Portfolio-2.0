import { profile } from "@/config/profile";
import { BrandMark } from "@/components/BrandMark";

const links = [
  { label: "Email", href: `mailto:${profile.email}` },
  { label: "LinkedIn", href: profile.linkedin.href },
  { label: "GitHub", href: profile.github },
];

export function SiteFooter() {
  return (
    <footer className="section-rule">
      <div className="page-shell flex flex-col gap-4 py-6 text-sm tracking-[0.01em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2"><BrandMark className="size-7 text-foreground" /> <span>© {new Date().getFullYear()} {profile.name} <span className="mx-2 text-primary">/</span>Frontend developer</span></p>
        <ul className="flex gap-6">
          {links.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className="focus-ring rounded-sm hover:text-foreground"
                {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
