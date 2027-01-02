import { useEffect } from "react";
import { plug } from "@lucasmarkes/hairline";
import { HairlineFigure } from "@/components/HairlineFigure";
import { Button } from "@/components/ui/button";
import { profile } from "@/config/profile";

export default function NotFoundPage() {
  useEffect(() => {
    const siteTitle = document.title;
    document.title = `Page not found, ${profile.name}`;
    return () => { document.title = siteTitle; };
  }, []);

  return (
    <main className="shell not-found">
      {/* The host answers every address with the app, so this is what tells search engines there is no page. */}
      <meta name="robots" content="noindex" />
      <HairlineFigure figure={plug} label="An unplugged cable beside a wall socket" className="hairline-figure" />
      <h1 className="section-title">Page not found</h1>
      <p className="muted">There is no page at this address.</p>
      <Button label="Back to home" href="/" />
    </main>
  );
}
