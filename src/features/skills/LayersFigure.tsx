import { exploded } from "@lucasmarkes/hairline";
import { HairlineFigure } from "@/components/HairlineFigure";

export default function LayersFigure() {
  return <HairlineFigure figure={exploded} label="An application interface separating into four layers" className="hairline-figure" />;
}
