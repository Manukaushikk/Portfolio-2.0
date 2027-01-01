import { useEffect, useRef, type MouseEvent } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { ContactLinks } from "@/components/ContactLinks";
import { ThemeSwitch } from "@/components/ThemeSwitch";
import { Button } from "@/components/ui/button";
import { sectionPath, sections, type SectionId } from "@/config/navigation";
import { profile } from "@/config/profile";
import { useMediaQuery } from "@/hooks/useMediaQuery";

interface SectionLinksProps {
  activeId: SectionId;
  onNavigate?: () => void;
}

function SectionLinks({ activeId, onNavigate }: SectionLinksProps) {
  return (
    <ul>
      {sections.map(({ id, label }) => (
        <li key={id}>
          <Link to={sectionPath(id)} aria-current={activeId === id ? "location" : undefined} onClick={onNavigate}>{label}</Link>
        </li>
      ))}
    </ul>
  );
}

const HomeLink = () => (
  <Link to="/" className="home-link" aria-label={`${profile.name}, home`}><BrandMark /></Link>
);

/** Desktop: a side rail whose marker rides a shaft to the current section. */
function Rail({ activeId }: { activeId: SectionId }) {
  const list = useRef<HTMLElement>(null);
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const active = list.current?.querySelector<HTMLElement>("[aria-current]");
    if (active && marker.current) marker.current.style.transform = `translateY(${active.offsetTop}px)`;
  }, [activeId]);

  return (
    <header className="rail">
      <HomeLink />
      <nav ref={list} aria-label="Sections" className="rail-nav">
        <span ref={marker} className="rail-marker" aria-hidden="true" />
        <SectionLinks activeId={activeId} />
      </nav>
      <ThemeSwitch />
    </header>
  );
}

/** Phones and tablets: a top bar and a full-screen menu. The native dialog traps focus and closes on Escape. */
function TopBar({ activeId }: { activeId: SectionId }) {
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();
  const open = (event: MouseEvent<HTMLElement>) => {
    // Safari does not focus a clicked button, and the dialog hands focus back to whatever had it.
    event.currentTarget.focus();
    menu.current?.showModal();
  };

  return (
    <header className="top-bar">
      <HomeLink />
      <div className="top-bar-actions">
        <ThemeSwitch />
        <Button variant="tertiary" iconOnly label="Open menu" icon={<Menu aria-hidden />} aria-haspopup="dialog" onClick={open} />
      </div>
      <dialog ref={menu} className="menu" aria-label="Menu" data-lenis-prevent>
        <div className="menu-head">
          <BrandMark />
          <Button variant="tertiary" iconOnly label="Close menu" icon={<X aria-hidden />} onClick={close} />
        </div>
        <nav aria-label="Sections" className="menu-nav"><SectionLinks activeId={activeId} onNavigate={close} /></nav>
        <ContactLinks />
      </dialog>
    </header>
  );
}

export function Navigation({ activeId }: { activeId: SectionId }) {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  return isDesktop ? <Rail activeId={activeId} /> : <TopBar activeId={activeId} />;
}
