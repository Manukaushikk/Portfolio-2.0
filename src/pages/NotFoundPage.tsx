import { plug } from "@lucasmarkes/hairline";
import { HairlineFigure } from "@/components/HairlineFigure";
import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <main className="shell not-found">
      <HairlineFigure figure={plug} label="An unplugged cable beside a wall socket" className="hairline-figure" />
      <h1 className="section-title">Page not found</h1>
      <p className="muted">There is no page at this address.</p>
      <Button label="Back to home" href="/" />
    </main>
  );
}
