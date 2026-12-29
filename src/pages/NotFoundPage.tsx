import { useEffect } from "react";
import { plug } from "@lucasmarkes/hairline";
import { Link, useLocation } from "react-router-dom";
import { HairlineFigure } from "@/components/HairlineFigure";
import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
  const { pathname } = useLocation();

  useEffect(() => {
    console.error("404: attempted to access a non-existent route:", pathname);
  }, [pathname]);

  return (
    <main className="container flex min-h-screen flex-col items-center justify-center gap-6 py-16 text-center">
      <HairlineFigure figure={plug} label="An unplugged cable beside a wall socket" className="w-full max-w-sm" />
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <p className="text-muted-foreground">Nothing lives at this address.</p>
      <Button asChild>
        <Link to="/">Back to home</Link>
      </Button>
    </main>
  );
}
