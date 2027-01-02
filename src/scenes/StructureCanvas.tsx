import { useState } from "react";
import { NeutralToneMapping } from "three";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useThemePreference } from "@/hooks/useThemePreference";
import { Structure } from "./Structure";

/** Quality settings: phones get fewer pixels and no shadow pass. */
const quality = {
  compact: { maxDpr: 1.5, castShadows: false },
  full: { maxDpr: 2, castShadows: true },
};

/** Loaded on demand. Renders only while a structure is on screen; Structure requests each next frame. */
export default function StructureCanvas({ onLost }: { onLost: () => void }) {
  const { theme } = useThemePreference();
  const { maxDpr, castShadows } = useMediaQuery("(min-width: 768px) and (pointer: fine)") ? quality.full : quality.compact;
  const [dprScale, setDprScale] = useState(1);

  return (
    <Canvas
      frameloop="demand"
      shadows="percentage"
      dpr={[1, Math.max(1, maxDpr * dprScale)]}
      camera={{ position: [0, 0, 12], fov: 24 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance", toneMapping: NeutralToneMapping }}
    >
      <PerformanceMonitor onDecline={() => setDprScale(0.6)} />
      <Environment key={theme} resolution={128} frames={1}>
        {theme === "dark" ? (
          <>
            <Lightformer form="rect" intensity={2.4} color="#eef4f0" position={[-4, 3, 3]} scale={[3, 6, 1]} />
            <Lightformer form="rect" intensity={1.6} color="#b9cfc3" position={[4, 0, 3]} scale={[2, 6, 1]} />
            <Lightformer form="rect" intensity={0.9} color="#d9c3ad" position={[0, -4, 2]} scale={[8, 2, 1]} />
          </>
        ) : (
          <>
            <Lightformer form="rect" intensity={2.6} color="#fff3e0" position={[-4, 4, 3]} scale={[6, 6, 1]} />
            <Lightformer form="rect" intensity={1.4} color="#e9eee8" position={[4, 1, 3]} scale={[4, 6, 1]} />
            <Lightformer form="rect" intensity={0.8} color="#e8d3bb" position={[0, -4, 2]} scale={[8, 3, 1]} />
          </>
        )}
      </Environment>
      <Structure theme={theme} castShadows={castShadows} onLost={onLost} />
    </Canvas>
  );
}
