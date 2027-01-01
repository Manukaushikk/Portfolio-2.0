import { Link } from "react-router-dom";
import { ContactLinks } from "@/components/ContactLinks";
import { sectionPath, sections } from "@/config/navigation";
import { profile } from "@/config/profile";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer-row">
        <p>© {new Date().getFullYear()} {profile.name}, {profile.location}</p>
        <nav aria-label="Footer">
          <ul>{sections.map(({ id, label }) => <li key={id}><Link to={sectionPath(id)} className="link">{label}</Link></li>)}</ul>
        </nav>
        <ContactLinks />
      </div>
    </footer>
  );
}
